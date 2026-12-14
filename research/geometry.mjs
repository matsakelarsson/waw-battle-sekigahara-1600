// The ground and the period features of battle.yaml, from the open data
// notes/topography.md names: the rice paddies of the Meiji maps (GSI's
// 明治期の低湿地 layer, the 1:20,000 sheets of 1888-1909), the dry fields of the
// fan, the cut-over hills and the woods above them, the villages of 1600 (the
// cores of 1891, made smaller), the streams and ponds, the three old roads
// (routed along today's lanes between the places the sources fix), the
// shrines, forts and barrier site, the named hills, Ishida's palisades, and
// the modern works left out of the relief. Writes downloads/geometry.json:
// { areas, features, excludes }, each a list of YAML flow lines for
// tools/research/assemble.mjs; downloads/roads.json, the road lines (lon/lat)
// that units.mjs marches the columns along; and downloads/wet.{json,bin}, the
// ponds for `npm run tracks`. Needs downloads/ (fetch.sh and
// dem.mjs fetch).
//   node research/geometry.mjs
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { makeGrid, writeWet } from '../tools/research/grid.mjs';
import { item, raw } from '../tools/research/features.mjs';
import { height } from './dem.mjs';
import { readPng } from './png.mjs';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const json = (f) => JSON.parse(readFileSync(here(f), 'utf8'));
// The relief's frame (view [136.4865, 35.3570], 10.6 x 6.4 km, with tools/terrain.mjs's margin) and a little more.
export const FRAME = { w: 136.400, s: 35.307, e: 136.575, n: 35.407 };
const G = makeGrid(FRAME, 20);
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
const flat = (pts) => `[${pts.map((p) => `[${r5(p).join(', ')}]`).join(', ')}]`;
const poly = (rings) => `[${rings.map(flat).join(', ')}]`;
const areas = [], features = [], excludes = [];
const d = (a, b) => Math.hypot((b[0] - a[0]) * G.kx, (b[1] - a[1]) * G.ky);
const inFrame = ([lon, lat]) => lon > FRAME.w && lon < FRAME.e && lat > FRAME.s && lat < FRAME.n;

// ---- Today's bare ground (GSI DEM5A/5B/10B, research/dem.mjs) at each 20 m cell, and its slope over 60 m.
const H = new Float32Array(G.NX * G.NY);
for (let c = 0; c < H.length; c++) H[c] = height(...G.lonlat(c));
const slope = new Float32Array(H.length);
for (let j = 3; j < G.NY - 3; j++) for (let i = 3; i < G.NX - 3; i++) {
  const c = j * G.NX + i, gx = (H[c + 3] - H[c - 3]) / 120, gy = (H[c + 3 * G.NX] - H[c - 3 * G.NX]) / 120;
  slope[c] = Math.hypot(gx, gy);
}

// ---- OpenStreetMap (ODbL), as fetched by fetch.d/topography.sh.
const osm = (f) => json(`downloads/topo-osm-${f}.json`).elements;
const water = osm('water'), modern = osm('modern'), roads = osm('roads'), named = osm('named');
const line = (e) => e.geometry.map((p) => [p.lon, p.lat]);
const wayRing = (e) => line(e);
const byId = (els, id) => els.find((e) => e.id === id);

// ---- Rice paddies of the Meiji maps: GSI's 明治期の低湿地 tiles (zoom 15), class 田 (pale yellow), read cell by cell.
const SWALE = here('downloads/topo-tiles/swale/15/');
const tiles = new Map();
const tileOf = (x, y) => { const k = `${x}/${y}`; if (!tiles.has(k)) { const f = `${SWALE}${x}/${y}.png`; tiles.set(k, existsSync(f) ? readPng(f) : null); } return tiles.get(k); };
const swaleAt = (lon, lat) => {
  const z = 15, fx = ((lon + 180) / 360) * 2 ** z * 256, r = (lat * Math.PI) / 180, fy = ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z * 256;
  const t = tileOf(Math.floor(fx / 256), Math.floor(fy / 256)); if (!t) return null;
  const o = ((Math.floor(fy) % 256) * 256 + (Math.floor(fx) % 256)) * 4, px = t.data;
  return px[o + 3] > 128 ? [px[o], px[o + 1], px[o + 2]] : null;
};
const isPaddy = (rgb) => rgb && Math.abs(rgb[0] - 251) < 6 && Math.abs(rgb[1] - 247) < 6 && Math.abs(rgb[2] - 176) < 8;
const paddyG = G.grid();
for (let c = 0; c < paddyG.length; c++) if (isPaddy(swaleAt(...G.lonlat(c)))) paddyG[c] = 1;

// ---- Ponds (wet for the track check; the Fujikawa is a fordable stream, which Ōtani's front crossed).
const PONDS = [[561144349, 'Tsuzuraike', ['the Tsuzura pond']], [430196219, 'Ikederaike', ['the Ikedera pond']]];
const wetG = G.grid();
for (const [id, name, aliases] of PONDS) {
  const e = byId(water, id), ring = wayRing(e);
  G.fill(wetG, [ring], 1);
  areas.push(`      - ${item({ kind: 'pond', name, aliases, polygon: raw(flat(G.simplify(ring, 4))), text: 'A pond: impassable.', source: `OpenStreetMap way ${id} (ODbL); on the 1891 sheet and named in the Nihon senshi (topography.md 3)`, estimate: true, why: "Today's outline; the pond is on the Meiji sheet, and the Nihon senshi names it" })}`);
}
// The small Satsuma pond by the Shimazu camp, only a point on the town's map.
const blob = ([lon, lat], r, n = 14, k0 = 0.7) => {
  let h = Math.abs(Math.round(lon * 1e5) * 31 + Math.round(lat * 1e5)) % 2147483647 || 1;
  const rnd = () => ((h = (h * 16807) % 2147483647) / 2147483647);
  const ks = Array.from({ length: n }, () => k0 + rnd() * (1.2 - k0));
  const ring = ks.map((k, i) => { const a = (i / n) * Math.PI * 2; return [lon + (r * k * Math.cos(a)) / G.kx, lat + (r * k * Math.sin(a)) / G.ky]; });
  return [...ring, ring[0]];
};
{ const ring = blob([136.45686, 35.36849], 25, 10, 0.8); G.fill(wetG, [ring], 1);
  areas.push(`      - ${item({ kind: 'pond', name: 'Satsumaike', polygon: raw(flat(ring)), text: 'A small pond by the Shimazu camp.', source: 'Gifu prefecture tourism page 6829 (position); a pond there on the 1891 sheet (topography.md 3)', estimate: true, why: 'Its size is drawn from the Meiji sheet; its age is not known' })}`); }

// ---- Streams and rivers: today's courses (OpenStreetMap), the dam lake on the Fujikawa drawn as the river.
const STREAMS = {
  藤古川: ['Fujikawa', 'river', 7, ['the Fujikawa', 'Fuji river', 'the Fuji river']],
  黒血川: ['Kurochigawa', 'stream', 3, ['the Kurochi stream']],
  梨木川: ['Teradanigawa', 'stream', 3, ['Nashinokigawa', 'the Teradani stream']],
  相川: ['Aikawa', 'stream', 3, ['the Aikawa']],
  大栗毛川: ['Ōkurigegawa', 'stream', 2, []],
  牧田川: ['Makitagawa', 'river', 12, ['the Makita river', 'Makita river']],
  日守川: ['Himorigawa', 'stream', 2, []],
  今須川: ['Imasugawa', 'stream', 3, []],
  泥川: ['Dorogawa', 'stream', 2, []],
  境野川: ['Sakainogawa', 'stream', 2, []],
  平本川: ['Hiramotogawa', 'stream', 2, []],
  五日市川: ['Itsukaichigawa', 'stream', 2, []],
  金草川: ['Kanakusagawa', 'stream', 2, []],
  色目川: ['Iromegawa', 'stream', 2, []],
  大谷川: ['Ōtanigawa', 'stream', 2, []],
  石畑川: ['Ishibatagawa', 'stream', 2, []],
  岩手川: ['Iwategawa', 'stream', 2, []],
};
const rivers = {};
for (const e of water) {
  const t = e.tags || {}; if (e.type !== 'way' || !/^(river|stream)$/.test(t.waterway || '') || !STREAMS[t.name]) continue;
  const l = line(e).filter(inFrame); if (l.length < 2) continue;
  (rivers[t.name] ??= []).push({ id: e.id, l });
}
// The Fujikawa through the dam lake: the lake's outline is modern; join the river across it straight.
for (const [jp, list] of Object.entries(rivers)) {
  const [name, kind, w, aliases] = STREAMS[jp];
  features.push(`    - ${item({ kind, name, aliases: aliases.length ? aliases : undefined, lines: raw(`[${list.map((x) => flat(G.simplify(x.l, 6))).join(', ')}]`), width_m: w, source: `OpenStreetMap (ODbL), ${list.length} ways (${jp}; topography.md 3)`, estimate: true, why: "Today's course from the national river data; in the hills it cannot have moved far, on the fan it may have moved by tens of metres" })}`);
}
// The Fujikawa across its dam lake (way 634085465 is modern): a straight join of the river ends at the lake.
{ const lake = byId(water, 634085465), ring = wayRing(lake), ends = [];
  for (const x of rivers['藤古川']) for (const p of [x.l[0], x.l.at(-1)]) if (ring.some((q) => d(p, q) < 40)) ends.push(p);
  if (ends.length >= 2) { ends.sort((a, b) => b[1] - a[1]); features.push(`    - ${item({ kind: 'river', name: 'Fujikawa', named: false, line: raw(flat([ends[0], ends.at(-1)])), width_m: 7, source: 'OpenStreetMap (ODbL): the river above and below the dam lake (way 634085465)', estimate: true, why: 'The dam is modern; the river is drawn straight across its lake' })}`); } }

// ---- The three old roads and the Makita road, routed along today's lanes between places the sources fix (topography.md 4).
// A graph of every public road but the motorways, trunk roads and their links (built since the 1960s), the cost of a metre
// lower on ways named for the old road, so a route keeps to the old road where today's map still names it.
const ROAD_OK = /^(primary|secondary|tertiary|unclassified|residential|track|path|footway|service|living_street)$/;
const nodes = new Map(), key = (p) => `${p[0].toFixed(7)},${p[1].toFixed(7)}`;
const addEdge = (a, b, cost) => { const ka = key(a), kb = key(b); if (!nodes.has(ka)) nodes.set(ka, { p: a, e: [] }); if (!nodes.has(kb)) nodes.set(kb, { p: b, e: [] }); nodes.get(ka).e.push([kb, cost]); nodes.get(kb).e.push([ka, cost]); };
const seenWays = new Set();
for (const e of [...roads, ...modern, ...named]) {
  const t = e.tags || {}; if (e.type !== 'way' || !t.highway || !ROAD_OK.test(t.highway) || seenWays.has(e.id) || !e.geometry) continue;
  seenWays.add(e.id);
  const nm = [t.name, t.alt_name, t.old_name].filter(Boolean).join('|');
  const f = /中山道|中仙道|北国|伊勢|往還/.test(nm) ? 0.45 : /^(primary|secondary)$/.test(t.highway) ? 1.1 : /^(path|footway|track|service)$/.test(t.highway) ? 1.5 : t.highway === 'residential' ? 1.3 : 1;
  const l = line(e); for (let i = 1; i < l.length; i++) addEdge(l[i - 1], l[i], d(l[i - 1], l[i]) * f);
}
/** Distance in metres from p to the segment a-b. */
const segDist = (p, a, b) => { const ax = (b[0] - a[0]) * G.kx, ay = (b[1] - a[1]) * G.ky, px = (p[0] - a[0]) * G.kx, py = (p[1] - a[1]) * G.ky, L = ax * ax + ay * ay, k = L ? Math.max(0, Math.min(1, (px * ax + py * ay) / L)) : 0; return Math.hypot(px - ax * k, py - ay * k); };
/** The cheapest way along the lanes from a to b, kept in a corridor round the straight line between them (a metre costs more the further it strays). */
function route(a, b, corridor = 120) {
  const near = (p) => { let best = null, bd = Infinity; for (const [k, n] of nodes) { const x = d(p, n.p); if (x < bd) { bd = x; best = k; } } return best; };
  const s = near(a), t = near(b), dist = new Map([[s, 0]]), prev = new Map(), heap = [[0, s]];
  while (heap.length) {
    let bi = 0; for (let i = 1; i < heap.length; i++) if (heap[i][0] < heap[bi][0]) bi = i;
    const [du, u] = heap.splice(bi, 1)[0]; if (u === t) break; if (du > dist.get(u)) continue;
    for (const [v, w] of nodes.get(u).e) {
      const q = nodes.get(v).p, off = segDist(q, a, b); if (off > corridor * 5) continue;
      const nd = du + w * (1 + (off / corridor) ** 2);
      if (nd < (dist.get(v) ?? Infinity)) { dist.set(v, nd); prev.set(v, u); heap.push([nd, v]); }
    }
  }
  if (!prev.has(t) && s !== t) return corridor < 1000 ? route(a, b, corridor * 2) : [a, b];
  const out = []; for (let k = t; k; k = prev.get(k)) out.unshift(nodes.get(k).p);
  return out;
}
// Routes joined through the places given, with any out-and-back spur to a place that sits off the road cut out.
// A place given as { at, hand: true } is joined to the one before by hand (a smooth line through it), where today's lanes do not keep to the old road.
const chain = (vias, corridor) => {
  const pts = vias.map((v) => (Array.isArray(v) ? v : v.at));
  const out = []; for (let i = 1; i < pts.length; i++) { const r = vias[i].hand ? [pts[i - 1], pts[i]] : route(pts[i - 1], pts[i], corridor); if (process.env.DEBUG) { let L = 0; for (let k = 1; k < r.length; k++) L += d(r[k - 1], r[k]); console.error(pts[i - 1].join(","), "->", pts[i].join(","), Math.round(L), "vs", Math.round(d(pts[i - 1], pts[i]))); } out.push(...(i === 1 ? r : r.slice(1))); }
  const res = [], at = new Map();
  for (const p of out) { const k = key(p); if (at.has(k)) { const j = at.get(k); for (const q of res.splice(j + 1)) at.delete(key(q)); } else { at.set(k, res.length); res.push(p); } }
  return res;
};
/** Drops the short jogs of a village street grid: a point between two legs under 110 m where the line turns more than 60°. */
function despike(l) {
  const turn = (a, b, c) => { const t1 = Math.atan2((b[0] - a[0]) * G.kx, (b[1] - a[1]) * G.ky), t2 = Math.atan2((c[0] - b[0]) * G.kx, (c[1] - b[1]) * G.ky); return Math.abs((((t2 - t1) * 180) / Math.PI + 540) % 360 - 180); };
  let out = l.slice(), changed = true;
  while (changed) {
    changed = false;
    for (let i = 1; i < out.length - 1; i++) if (d(out[i - 1], out[i]) < 110 && d(out[i], out[i + 1]) < 110 && turn(out[i - 1], out[i], out[i + 1]) > 60) { out.splice(i, 1); changed = true; break; }
  }
  return out;
}
const ROADS = [
  { id: 'nakasendo', name: 'Nakasendō', aliases: ['the Nakasendō', 'Nakasendo'], width: 6,
    via: [[136.4020, 35.3437], [136.4216, 35.3497], [136.43522, 35.34857], { at: [136.4397, 35.3496], hand: true }, [136.4459, 35.3568], [136.4524, 35.3583], { at: [136.4555, 35.3586], hand: true }, { at: [136.4583, 35.3591], hand: true }, [136.4626, 35.3604],
      [136.4700, 35.3625], [136.4768, 35.3640], [136.4863, 35.3655], [136.4930, 35.3676], [136.4980, 35.3690], [136.51175, 35.37079], [136.5270, 35.3710], { at: [136.5450, 35.3725], hand: true }, { at: [136.5700, 35.3745], hand: true }],
    source: 'OpenStreetMap ways named 中山道 (ODbL; 34285552, 34313354, 810128777, 113464164, 819854066 and others) and the lanes between them; the 1891 sheet; the Nihon senshi (topography.md 4)',
    why: 'The ancient Tōsandō: its line is fixed in the Imasu and Yamanaka valleys, where there is no room for another; on the fan and through the villages it follows today\'s old-road lanes' },
  { id: 'hokkoku', name: 'Hokkoku road', aliases: ['the Hokkoku road', 'Hokkoku kaidō', 'the Hokkoku kaidō'], width: 4,
    via: [[136.4768, 35.3643], { at: [136.4720, 35.3648], hand: true }, { at: [136.4672, 35.3653], hand: true }, { at: [136.4628, 35.3667], hand: true }, { at: [136.4570, 35.3695], hand: true }, [136.4500, 35.3730], { at: [136.4450, 35.3742], hand: true }, { at: [136.4400, 35.3760], hand: true }, [136.4300, 35.3810], [136.4060, 35.3930]],
    source: 'OpenStreetMap ways with alt_name 北国脇往還 (ODbL; 45171447, 562935638, 45171442, today NR 365); the Nihon senshi (it branches north-west at the Hachiman shrine); the 1931 designation text (Ieyasu\'s last camp on its right) (topography.md 4)',
    why: 'The road\'s course is attested; its line follows today\'s road and lanes' },
  { id: 'ise', name: 'Ise road', aliases: ['the Ise road', 'Ise kaidō', 'Makita road', 'the Makita road'], width: 4,
    via: [[136.4676, 35.3619], [136.4760, 35.3575], [136.4812, 35.3512], [136.4840, 35.3470], [136.4880, 35.3420], [136.4951, 35.3350], { at: [136.4960, 35.3290], hand: true }],
    source: 'The Nihon senshi (the road to Ise past the Tsuzura pond, by Makita); Nakai 2026 (the 小字 伊勢街道); today NR 365 and prefectural road 56 down the valley (OpenStreetMap, ODbL) (topography.md 4)',
    why: 'Attested as a route; its line in the valley follows today\'s road. Nakai argues for an older line below the barrier' },
  { id: 'kurihara', name: 'Road to Ōgaki by Kurihara', aliases: ['the road round the south of Nangū'], width: 3,
    via: [[136.4880, 35.3420], { at: [136.4960, 35.3375], hand: true }, { at: [136.5050, 35.3350], hand: true }, { at: [136.5150, 35.3340], hand: true }, { at: [136.5240, 35.3318], hand: true }, { at: [136.5300, 35.3275], hand: true }, { at: [136.5370, 35.3255], hand: true }, { at: [136.5460, 35.3300], hand: true }, { at: [136.5580, 35.3360], hand: true }, { at: [136.5700, 35.3420], hand: true }],
    source: 'The Nihon senshi, image 0110 (the West marched from Ōgaki by Noguchi onto the Makita road, round the south side of Nangū, steering by Chōsokabe\'s fires on Kurihara-yama) (topography.md 4); the valley floor on the GSI elevation model',
    why: 'The route is attested; its line, down the Makitagawa valley south of Kuriharayama and out onto the plain, is a guess along the valley floor' },
];
const roadLines = {};
for (const r of ROADS) {
  const l = G.simplify(despike(chain(r.via, 110)), 18);
  roadLines[r.id] = l;
  features.push(`    - ${item({ kind: r.id === 'kurihara' ? 'track' : 'road', name: r.name, aliases: r.aliases, line: raw(flat(l)), width_m: r.width, source: r.source, estimate: true, why: r.why })}`);
}
writeFileSync(here('downloads/roads.json'), JSON.stringify(roadLines));

// ---- Villages of 1600: the cores of the 1891 sheet, made smaller (the post stations came in 1601-02) (topography.md 6).
const VILLAGES = [
  // name, core, radius m (Sekigahara is a street village drawn along the road), aliases
  ['Sekigahara', [136.4700, 35.3625], 0, ['Sekigahara village']],
  ['Koseki', [136.4570, 35.3695], 130, []], ['Koike', [136.4605, 35.3672], 70, []],
  ['Tama', [136.4400, 35.3760], 110, []], ['Fujishita', [136.4550, 35.3585], 90, []], ['Matsuo', [136.4610, 35.3595], 100, []],
  ['Yamanaka', [136.4440, 35.3580], 100, []], ['Imasu', [136.4352, 35.3486], 120, []], ['Nogami', [136.4980, 35.3690], 110, []],
  ['Ibuki', [136.4875, 35.3740], 110, []], ['Tarui', [136.5270, 35.3710], 200, []], ['Miyashiro', [136.5270, 35.3620], 140, []],
  ['Kurihara', [136.5430, 35.3395], 110, []], ['Monzen', [136.4840, 35.3470], 80, []], ['Makita', [136.4880, 35.3420], 130, []],
];
// Sekigahara: along the Nakasendō for about 800 m round its middle, 70 m either side.
const along = (l, c, half) => { const s0 = l.findIndex((p) => d(p, c) < 60); const pts = l.filter((p) => d(p, c) < half); return pts.length > 1 ? pts : l.slice(Math.max(0, s0 - 3), s0 + 3); };
function ribbon(pts, w) {
  const L = [], R = [];
  pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = (b[0] - a[0]) * G.kx, dy = (b[1] - a[1]) * G.ky, n = Math.hypot(dx, dy) || 1; L.push([p[0] - (dy / n) * w / G.kx, p[1] + (dx / n) * w / G.ky]); R.push([p[0] + (dy / n) * w / G.kx, p[1] - (dx / n) * w / G.ky]); });
  return [...L, ...R.reverse(), L[0]];
}
const villageRings = [];
for (const [name, at, r, aliases] of VILLAGES) {
  const ring = r ? blob(at, r, 12) : ribbon(G.simplify(along(roadLines.nakasendo, at, 420), 5), 60);
  villageRings.push([name, ring, at, r || 420]);
  features.push(`    - ${item({ kind: 'village', name, aliases: aliases.length ? aliases : undefined, polygon: raw(flat(ring)), source: name === 'Koike' ? 'The Nihon senshi, image 0113 (Shimazu at Koike village, 1.5 chō right of Ishida); the Shimazu marker (topography.md 6)' : `The 1:20,000 sheets of 1888-1909 (今昔マップ on the web), the village core (topography.md 6)`, estimate: true, why: name === 'Sekigahara' ? 'A village on the road in 1600 (the post station was set up in 1601-02): drawn as 800 m of the street village of 1891' : 'The core of the Meiji village, drawn smaller for 1600' })}`);
}

// ---- Ground: paddy (harvested, wet), dry fields on the gentle ground, gardens round the villages, woods on the high hills, cut-over hills (the default).
const fieldG = G.grid(), woodG = G.grid(), gardenG = G.grid(), riceG = G.grid();
for (const [name, , at, r] of villageRings) G.fill(gardenG, [name === 'Sekigahara' ? ribbon(G.simplify(along(roadLines.nakasendo, at, 480), 5), 130) : blob(at, r + 70, 14, 0.85)], 1);
for (let c = 0; c < H.length; c++) {
  if (!Number.isFinite(H[c]) || wetG[c]) continue;
  if (paddyG[c]) riceG[c] = 1;
  else if (gardenG[c] && slope[c] < 0.12) continue;
  else if (H[c] > 215) woodG[c] = 1;
  else if (slope[c] < 0.07) fieldG[c] = 1;
}
for (let c = 0; c < H.length; c++) if (!gardenG[c] || riceG[c] || woodG[c] || slope[c] >= 0.12) gardenG[c] = 0; else fieldG[c] = 0;
const P = (g, min, tol) => G.polygons(g, min, tol);
for (const p of P(riceG, 1.5, 15)) areas.push(`      - ${item({ kind: 'stubble', polygons: raw(poly(p)), text: "Rice paddies, most of them reaped by the ninth month: small fields of stubble between low earth bunds, drained for the harvest but soaked by the night's rain. Soft, slippery going, worst for horse.", source: "GSI, 明治期の低湿地 (paddy read from the 1:20,000 sheets of 1888-1909), on a 20 m grid (topography.md 7)", estimate: true, why: 'The paddy of 1891 is an upper bound for 1600; whether it was reaped by 21 October is a guess from the season' })}`);
for (const p of P(fieldG, 2, 15)) areas.push(`      - ${item({ kind: 'ploughland', polygons: raw(poly(p)), text: 'Dry fields on the fan: millet, soy and buckwheat reaped, some ground turned for winter barley. Open, but muddy after the rain.', source: 'The 1891 sheet (field symbols on the fan); GSI 明治期の低湿地 (not paddy); gentle ground under 7 % on the GSI elevation model (topography.md 7)', estimate: true, why: 'Drawn on the gentle ground that was not paddy in 1891; the crops of 1600 are a guess from the season' })}`);
for (const p of P(gardenG, 0.5, 12)) areas.push(`      - ${item({ kind: 'gardens', polygons: raw(poly(p)), text: 'House plots with their gardens, trees and hedges round the village.', source: 'The village cores of the 1891 sheet (topography.md 6)', estimate: true, why: 'A band round each village core' })}`);
for (const p of P(woodG, 3, 20)) areas.push(`      - ${item({ kind: 'woods', polygons: raw(poly(p)), source: 'GSI elevation model above 215 m; the 1931 designation text (Sasaoyama in short grass and pines) and the 1960s photographs (topography.md 7)', estimate: true, why: 'The high hills drawn as woods, the low hills round the basin as cut-over grass and brush' })}`);

// ---- Shrines, forts, the barrier site, monuments of the battle (topography.md 1, 5, 6).
const POINTS = [
  ['church', 'Nangū shrine', [136.52523, 35.36074], 'OpenStreetMap way 838553678 (ODbL); Wikipedia ja, 南宮大社', 'The great shrine at the north foot of Nangū (burnt in 1600, rebuilt in 1642)', ['Nangū Taisha']],
  ['church', 'Hachiman shrine', [136.47680, 35.36429], 'OpenStreetMap node 6050290391 (ODbL); the Nihon senshi (the Hokkoku road branches off in front of it)', null, []],
  ['church', 'Seki Myōjin shrine', [136.45900, 35.35870], 'The Nihon senshi; 朝野舊聞裒藁 (Fukushima backed by the 関明神 wood) (topography.md 5)', 'Its place is put at the barrier site', []],
  ['castle', 'Matsuo fort', [136.45432, 35.34708], 'Gifu prefecture page 6715; Wikipedia ja, 松尾山 (topography.md 2)', null, ['the Matsuo fort']],
  ['castle', 'Tamajō', [136.43598, 35.36269], 'Wikidata; town map c; Wikipedia ja (castle earthworks in the lidar) (topography.md 2)', 'A hill fort whose use in 1600 rests on the revisionist reading (Shiramine, Takahashi)', []],
  ['monument', 'Fuwa barrier site', [136.45846, 35.35897], 'Wikidata Q10868912; Nakai 2026 (the barrier of 672-789, low ramparts under fields in 1600) (topography.md 5)', null, ['the Fuwa barrier', 'Fuwa barrier']],
];
for (const [kind, name, at, source, why, aliases] of POINTS) features.push(`    - ${item({ kind, name, aliases: aliases.length ? aliases : undefined, at: raw(flat([at]).slice(1, -1)), source, estimate: why ? true : undefined, why: why || undefined })}`);

// ---- Named hills (summits from the GSI grid, topography.md 2).
const HILLS = [
  ['Sasaoyama', [136.45818, 35.37241], ['Sasao', 'Mount Sasao']], ['Tenmanyama', [136.45468, 35.36377], ['Mount Tenman']],
  ['North Tenmanyama', [136.45673, 35.36674], []], ['Matsuoyama', [136.45433, 35.34695], ['Mount Matsuo', 'Matsuo']],
  ['Nangūsan', [136.50868, 35.34789], ['Mount Nangū', 'Nangū']], ['Momokubariyama', [136.48808, 35.36418], ['Momokubari']],
  ['Okayama', [136.47053, 35.36953], ['Maruyama']], ['Asakurayama', [136.51242, 35.35963], []], ['Kuriharayama', [136.53258, 35.33817], ['Kurihara-yama']],
  ['Jigaimine', [136.45442, 35.35779], []], ['Hirano', [136.45843, 35.35527], ['the Hirano heights']], ['Jinbano', [136.46516, 35.36558], []],
  ['Aikawayama', [136.4560, 35.3830], []], ['Iwateyama', [136.4700, 35.3830], ['Iwate-yama']],
];
for (const [name, at, aliases] of HILLS) {
  const h = height(...at);
  features.push(`    - ${item({ kind: 'hill', name, aliases: aliases.length ? aliases : undefined, at: raw(flat([at]).slice(1, -1)), source: `GSI elevation model (${Math.round(h)} m); topography.md 2${name === 'Jinbano' ? ' (a step on the fan, not a hill)' : ''}` })}`);
}

// ---- Ishida's double palisade in front of Sasaoyama, with bowmen and gunmen under it (Nihon senshi image 0113), across the slope below Shima Sakon's camp.
{ const c = [136.46030, 35.37050], f = 135 * Math.PI / 180;   // facing south-east
  const off = (p, e, n) => [p[0] + e / G.kx, p[1] + n / G.ky], ux = Math.sin(f), uy = Math.cos(f), sx = Math.cos(f), sy = -Math.sin(f);
  const ls = [0, 25].map((k) => [-260, -130, 0, 130, 260].map((a) => off(c, sx * a + ux * k, sy * a + uy * k)));
  features.push(`    - ${item({ kind: 'fence', name: "Ishida's palisades", aliases: ['the palisades', 'the double palisade'], lines: raw(`[${ls.map(flat).join(', ')}]`), smooth: false, source: 'Nihon senshi, image 0113 (Shima and Gamō at Koike behind a double palisade, with bow and gun men under it) (forces.md 2.3)', estimate: true, why: 'Its line and length are not known: drawn across the foot of Sasaoyama in front of the Shima Sakon marker' })}`); }

// ---- Modern works left out of the relief (topography.md 12): railways (1883 on), the Shinkansen (1964), the Meishin
// and its interchange (1963-65), the trunk roads and bypass, the dam lake, the quarry, the golf course, factories.
// Each as a line with its width, or an area: a merged network would come back as rings round whole fields.
const exLines = [], exAreas = [];
for (const e of modern) {
  const t = e.tags || {}; if (e.type !== 'way' || !e.geometry) continue;
  const l = line(e); if (!l.some(inFrame)) continue;
  if (t.railway === 'rail') exLines.push([l, t.highspeed === 'yes' ? 110 : 80, t.highspeed === 'yes' ? 'the Tōkaidō Shinkansen (1964)' : 'the Tōkaidō line (1883-89)']);
  else if (/^motorway/.test(t.highway || '')) exLines.push([l, t.highway === 'motorway' ? 100 : 50, 'the Meishin Expressway and its interchange (1963-65)']);
  else if (/^trunk/.test(t.highway || '')) exLines.push([l, 45, 'National Route 21 and its bypass']);
  else if (t.leisure === 'golf_course' || t.landuse === 'quarry' || t.landuse === 'industrial') exAreas.push([l, t.leisure === 'golf_course' ? 'the Sekigahara golf course' : t.landuse === 'quarry' ? 'the limestone quarry on Nangū' : 'a factory site']);
}
exAreas.push([wayRing(byId(water, 634085465)), 'the Fujikawa dam lake']);
for (const [l, w, what] of exLines) { const s = G.simplify(l, 10); if (s.length > 1) excludes.push(`      - ${item({ name: 'Modern work', line: raw(flat(s)), width_m: w, source: 'OpenStreetMap (ODbL) (topography.md 12)', why: `${what[0].toUpperCase()}${what.slice(1)}: made after 1600, filled in from the ground round it` })}`); }
for (const [l, what] of exAreas) excludes.push(`      - ${item({ name: 'Modern work', polygon: raw(flat(G.simplify(l, 10))), source: 'OpenStreetMap (ODbL) (topography.md 12)', why: `${what[0].toUpperCase()}${what.slice(1)}: made after 1600, filled in from the ground round it` })}`);

writeFileSync(here('downloads/geometry.json'), JSON.stringify({ areas, features, excludes }));
writeWet(G, wetG, here('downloads'));
const ha = (g) => Math.round(g.reduce((a, b) => a + b, 0) * G.CELL * G.CELL / 1e4);
console.error(`paddy ${ha(riceG)} ha, fields ${ha(fieldG)} ha, gardens ${ha(gardenG)} ha, woods ${ha(woodG)} ha, wet ${ha(wetG)} ha; excludes ${excludes.length}; areas ${areas.length}, features ${features.length}`);
