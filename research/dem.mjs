// Today's bare ground round Sekigahara, from the Geospatial Information
// Authority of Japan (GSI, 国土地理院): the 地理院タイル 数値標高モデル, served
// as text tiles of 256 × 256 heights (metres, "e" where there is none):
//  - DEM5A (dem5a, zoom 15, ~3.9 m cells): from airborne laser survey,
//    bare earth (the 基盤地図情報 5 m mesh, laser), where it has been flown;
//  - DEM5B (dem5b, zoom 15): from photogrammetry, where DEM5A has no value;
//  - DEM10B (layer "dem", zoom 14, ~7.8 m cells): from the 1:25,000 contours,
//    everywhere, where neither 5 m model has one.
// They are fetched over FRAME without a login and resampled bilinearly onto a
// lon/lat grid, which tools/terrain.mjs reads as terrain.relief.elevation:
// downloads/gsi-dem.json ({ w, s, e, n, nx, ny }) and downloads/gsi-dem.bin
// (float32 little-endian, north row first; NaN where no tile has a value,
// which terrain.mjs fills from Copernicus GLO-30). The tiles themselves are
// kept in downloads/gsi-tiles/ so a rerun does not fetch them again.
//
//   node research/dem.mjs fetch                       fetch the tiles, write the grid
//   node research/dem.mjs at lon,lat [lon,lat ...]    height at each point
//   node research/dem.mjs top lon,lat radius_m        highest cell within radius_m
//   node research/dem.mjs low lon,lat radius_m        lowest cell within radius_m
//   node research/dem.mjs line lon,lat lon,lat [step_m]  heights along a line
//
// Licence: GSI content terms (国土地理院コンテンツ利用規約), compatible with
// CC BY 4.0; credit "国土地理院 地理院タイル（数値標高モデル）" (topography.md).
import { fileURLToPath } from 'node:url';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const UA = 'battle-map-research/1.0';
export const kx = 111320 * Math.cos((35.36 * Math.PI) / 180), ky = 110950;
const here = (f) => fileURLToPath(new URL(f, import.meta.url));
// The grid's frame: wider than the relief's (view plus margin) so the view can move.
export const FRAME = { w: 136.375, s: 35.295, e: 136.595, n: 35.415 };
const CELL = { lon: 0.00005, lat: 0.000045 };   // about 4.5 m by 5 m
const TILES = here('downloads/gsi-tiles/');
const OUT = here('downloads/gsi-dem');

const tileX = (lon, z) => ((lon + 180) / 360) * 2 ** z;
const tileY = (lat, z) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z; };

async function getTile(layer, z, x, y) {
  const f = `${TILES}${layer}-${z}-${x}-${y}.txt`;
  if (existsSync(f)) { const t = readFileSync(f, 'utf8'); return t === '' ? null : t; }
  for (let i = 0; i < 4; i++) {
    const r = await fetch(`https://cyberjapandata.gsi.go.jp/xyz/${layer}/${z}/${x}/${y}.txt`, { headers: { 'User-Agent': UA } });
    if (r.status === 404) { writeFileSync(f, ''); return null; }
    if (r.ok) { const t = await r.text(); writeFileSync(f, t); return t; }
    await new Promise((ok) => setTimeout(ok, 5000 * (i + 1)));
  }
  throw new Error(`fetch failed: ${layer}/${z}/${x}/${y}`);
}
const parse = (t) => { const v = new Float32Array(65536).fill(NaN); if (!t) return v; t.trim().split('\n').forEach((row, j) => row.split(',').forEach((s, i) => { if (s !== 'e') v[j * 256 + i] = +s; })); return v; };

async function fetchGrid() {
  mkdirSync(TILES, { recursive: true });
  const layers = [['dem5a', 15], ['dem5b', 15], ['dem', 14]];
  const tiles = new Map();
  // A finer model's tile with a gap is filled from the coarser ones; a whole tile is not.
  const gaps = new Set();   // zoom-15 tiles with a cell no finer model had
  for (const [layer, z] of layers) {
    const x0 = Math.floor(tileX(FRAME.w, z)), x1 = Math.floor(tileX(FRAME.e, z)), y0 = Math.floor(tileY(FRAME.n, z)), y1 = Math.floor(tileY(FRAME.s, z));
    let n = 0;
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
      const kids = z === 15 ? [`${x}/${y}`] : [0, 1].flatMap((a) => [0, 1].map((b) => `${2 * x + a}/${2 * y + b}`));
      if (layer !== 'dem5a' && !kids.some((k) => gaps.has(k))) continue;
      const v = parse(await getTile(layer, z, x, y)); tiles.set(`${layer}/${x}/${y}`, v); n++;
      if (z === 15) { if (v.some((h) => !Number.isFinite(h))) gaps.add(`${x}/${y}`); else gaps.delete(`${x}/${y}`); }
    }
    console.error(`${layer}: ${n} tiles, ${gaps.size} with gaps`);
  }
  const sample = (layer, z, lon, lat) => {
    const fx = tileX(lon, z) * 256 - 0.5, fy = tileY(lat, z) * 256 - 0.5, ix = Math.floor(fx), iy = Math.floor(fy), ax = fx - ix, ay = fy - iy;
    const px = (X, Y) => { const t = tiles.get(`${layer}/${X >> 8}/${Y >> 8}`); return t ? t[(Y & 255) * 256 + (X & 255)] : NaN; };
    const a = px(ix, iy), b = px(ix + 1, iy), c = px(ix, iy + 1), d = px(ix + 1, iy + 1);
    if (![a, b, c, d].every(Number.isFinite)) { const near = px(Math.round(fx), Math.round(fy)); return near; }
    return a * (1 - ax) * (1 - ay) + b * ax * (1 - ay) + c * (1 - ax) * ay + d * ax * ay;
  };
  const nx = Math.round((FRAME.e - FRAME.w) / CELL.lon), ny = Math.round((FRAME.n - FRAME.s) / CELL.lat);
  const out = new Float32Array(nx * ny), count = { dem5a: 0, dem5b: 0, dem: 0, none: 0 };
  for (let j = 0; j < ny; j++) {
    const lat = FRAME.n - (j + 0.5) * CELL.lat;
    for (let i = 0; i < nx; i++) {
      const lon = FRAME.w + (i + 0.5) * CELL.lon;
      let v = NaN, from = 'none';
      for (const [layer, z] of layers) { v = sample(layer, z, lon, lat); if (Number.isFinite(v)) { from = layer; break; } }
      out[j * nx + i] = v; count[from]++;
    }
  }
  writeFileSync(`${OUT}.bin`, Buffer.from(out.buffer));
  writeFileSync(`${OUT}.json`, JSON.stringify({ ...FRAME, nx, ny, source: 'GSI DEM5A, DEM5B, DEM10B tiles', cells: count }));
  console.error(`${nx} × ${ny} cells:`, count);
}

let grid = null;
function load() {
  if (grid) return grid;
  const meta = JSON.parse(readFileSync(`${OUT}.json`, 'utf8')), buf = readFileSync(`${OUT}.bin`);
  grid = { ...meta, z: new Float32Array(buf.buffer, buf.byteOffset, meta.nx * meta.ny) };
  return grid;
}
/** Height of today's ground at [lon, lat] (bilinear), NaN outside the grid. */
export function height(lon, lat) {
  const g = load(), fx = ((lon - g.w) / (g.e - g.w)) * g.nx - 0.5, fy = ((g.n - lat) / (g.n - g.s)) * g.ny - 0.5;
  const i = Math.floor(fx), j = Math.floor(fy); if (i < 0 || j < 0 || i >= g.nx - 1 || j >= g.ny - 1) return NaN;
  const ax = fx - i, ay = fy - j, z = (I, J) => g.z[J * g.nx + I];
  return z(i, j) * (1 - ax) * (1 - ay) + z(i + 1, j) * ax * (1 - ay) + z(i, j + 1) * (1 - ax) * ay + z(i + 1, j + 1) * ax * ay;
}
function extreme(lon, lat, r, sign) {
  let best = null;
  for (let dy = -r; dy <= r; dy += 5) for (let dx = -r; dx <= r; dx += 5) {
    if (dx * dx + dy * dy > r * r) continue;
    const p = [lon + dx / kx, lat + dy / ky], h = height(...p);
    if (Number.isFinite(h) && (!best || sign * h > sign * best.h)) best = { p, h };
  }
  return best;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, ...a] = process.argv.slice(2), pt = (s) => s.split(',').map(Number);
  const f = (p) => `[${p[0].toFixed(5)}, ${p[1].toFixed(5)}]`;
  if (cmd === 'fetch') await fetchGrid();
  else if (cmd === 'at') for (const s of a) console.log(s, height(...pt(s)).toFixed(1));
  else if (cmd === 'top' || cmd === 'low') { const b = extreme(...pt(a[0]), +a[1], cmd === 'top' ? 1 : -1); console.log(f(b.p), b.h.toFixed(1)); }
  else if (cmd === 'line') {
    const A = pt(a[0]), B = pt(a[1]), step = +(a[2] || 50), L = Math.hypot((B[0] - A[0]) * kx, (B[1] - A[1]) * ky);
    for (let s = 0; s <= L; s += step) { const k = s / L, p = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]; console.log(Math.round(s), f(p), height(...p).toFixed(1)); }
  } else console.error('usage: node research/dem.mjs fetch | at | top | low | line');
}
