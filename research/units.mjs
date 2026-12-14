// The units and people of battle.yaml and their tracks from the night of 20
// October to the evening of 21 October 1600 (Gregorian; Keichō 5, 9th month,
// 14th-15th days), in the traditional account (the Nihon senshi of 1893 and
// the Edo chronicles behind it), the only one with a clock from start to end.
// Who and how many: notes/forces.md § 7 (the 1600 lists); where they stood:
// notes/topography.md § 1 (the markers); when: notes/time-of-day.md § 6 and
// notes/chronology.md A5-B12; what befell the people: notes/people.md. Where
// a unit went between the moments the sources tell is a sketch.
//
// Places are metres east (x) and north (y) of the Fuwa barrier's east side,
// written as [lon, lat] through L(). Times are minutes from midnight of the
// 21st (negative on the 20th); tm() writes them for tracks.mjs.
//
// Kobayakawa's three attacking bodies and the four (Wakisaka, Kutsuki, Ogawa,
// Akaza) change sides in the battle. Each is laid out here as two (w-… until
// the minute it turns, e-… after), and printed as one unit, without the prefix,
// whose first Eastern point carries `side: east` (TURNED below).
//
// Run by tools/research/assemble.mjs; printed with tools/research/tracks.mjs.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { tracks } from '../tools/research/tracks.mjs';
import { kx, ky } from './dem.mjs';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const T = tracks({ origin: [136.4626, 35.3604], kx, ky, day: '1600-10-21' });
const { M, dist, bearing, U, P, ev } = T;
const L = (lon, lat) => M([lon, lat]);
const pad = (n) => String(n).padStart(2, '0');
/** Minutes (negative on the 20th) as tracks.mjs reads them. */
const tm = (m) => { m = Math.round(m); const k = m < 0 ? 'p' : m >= 1440 ? 'n' : '', r = ((m % 1440) + 1440) % 1440; return `${k}${pad(Math.floor(r / 60))}:${pad(r % 60)}`; };
/** "HH:MM" (or "pHH:MM") to minutes. */
const mn = (s) => { const k = s[0] === 'p' ? -1440 : s[0] === 'n' ? 1440 : 0, [h, m] = s.replace(/^[pn]/, '').split(':'); return k + +h * 60 + +m; };
const off = (a, b, d) => { const r = (b * Math.PI) / 180; return [a[0] + Math.sin(r) * d, a[1] + Math.cos(r) * d]; };
const mid = (a, b, k = 0.5) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

// ---- Units: who, how many, and their block as a line (forces.md 7.1-7.2).
const UNITS = [
  // id, side, name, short, type, echelon, men, commander (person id), frontage, depth
  ['e-ieyasu-van', 'east', "Ieyasu's hatamoto, van: gun and bow captains, the long spears of the Hachiōji men", 'Ieyasu van', 'infantry', 'brigade', 6000, 'ieyasu', 350, 85],
  ['e-ieyasu-hq', 'east', 'Tokugawa Ieyasu and his guard, under the golden fan standard', 'Ieyasu', 'headquarters', 'brigade', 6000, 'ieyasu', 350, 85],
  ['e-ieyasu-rear', 'east', "Ieyasu's rear: the Ōban, Shoinban, Ōsuga and Honda Narishige", 'Ieyasu rear', 'infantry', 'division', 8000, 'ieyasu', 430, 95],
  ['e-ii-1', 'east', 'Ii Naomasa, first and second sonae (Kimata, Suzuki), in red armour', 'Ii (front)', 'infantry', 'regiment', 2000, 'ii-naomasa', 160, 60],
  ['e-ii-2', 'east', 'Ii Naomasa, main body, in red armour', 'Ii', 'infantry', 'regiment', 1600, 'ii-naomasa', 140, 55],
  ['e-ii-horse', 'east', 'Ii Naomasa and Matsudaira Tadayoshi with about 30 horsemen', 'Ii and Tadayoshi', 'cavalry', 'battalion', 30, 'ii-naomasa', 30, 15],
  ['e-tadayoshi', 'east', 'Matsudaira Tadayoshi', 'Tadayoshi', 'infantry', 'brigade', 3000, 'matsudaira-tadayoshi', 215, 70],
  ['e-honda', 'east', 'Honda Tadakatsu', 'Honda', 'infantry', 'battalion', 500, 'honda-tadakatsu', 60, 40],
  ['e-fukushima-1', 'east', 'Fukushima Masanori, first sonae (Fukushima Tanba), with the 800 guns', 'Fukushima 1', 'infantry', 'regiment', 2000, 'fukushima-masanori', 160, 60],
  ['e-fukushima-2', 'east', 'Fukushima Masanori, second sonae (Ozeki Iwami)', 'Fukushima 2', 'infantry', 'regiment', 2000, 'fukushima-masanori', 160, 60],
  ['e-fukushima-3', 'east', 'Fukushima Masanori and his son Masayuki, hatamoto and rear', 'Fukushima', 'infantry', 'regiment', 2500, 'fukushima-masanori', 190, 65],
  ['e-kuroda', 'east', 'Kuroda Nagamasa', 'Kuroda', 'infantry', 'regiment', 1300, 'kuroda-nagamasa', 120, 55],
  ['e-kuroda-flank', 'east', "Kuroda's picked party: 15 horse with foot and Suga Rokunosuke's gunmen, guided by Takenaka's men", 'Kuroda party', 'infantry', 'battalion', 200, 'kuroda-nagamasa', 50, 30],
  ['e-takenaka', 'east', 'Takenaka Shigekado', 'Takenaka', 'infantry', 'battalion', 200, null, 40, 30],
  ['e-hosokawa', 'east', 'Hosokawa (Nagaoka) Tadaoki', 'Hosokawa', 'infantry', 'regiment', 2000, null, 160, 60],
  ['e-kato', 'east', 'Katō Yoshiaki', 'Katō', 'infantry', 'regiment', 1600, null, 140, 55],
  ['e-tanaka', 'east', 'Tanaka Yoshimasa', 'Tanaka', 'infantry', 'brigade', 4000, null, 265, 75],
  ['e-tsutsui', 'east', 'Tsutsui Sadatsugu (his presence on the field is doubted)', 'Tsutsui', 'infantry', 'regiment', 1000, null, 100, 50],
  ['e-ikoma', 'east', 'Ikoma Kazumasa', 'Ikoma', 'infantry', 'regiment', 900, null, 95, 45],
  ['e-kanamori', 'east', 'Kanamori Nagachika', 'Kanamori', 'infantry', 'battalion', 600, null, 70, 45],
  ['e-todo', 'east', 'Tōdō Takatora', 'Tōdō', 'infantry', 'regiment', 1500, 'todo-takatora', 135, 55],
  ['e-kyogoku', 'east', 'Kyōgoku Takatomo', 'Kyōgoku', 'infantry', 'regiment', 1500, null, 135, 55],
  ['e-terasawa', 'east', 'Terasawa Hirotaka (his presence on the field is doubted)', 'Terasawa', 'infantry', 'regiment', 1200, null, 115, 50],
  ['e-oda-yuraku', 'east', 'Oda Yūraku (Nagamasu) and his son Nagataka', 'Oda Yūraku', 'infantry', 'battalion', 450, null, 55, 40],
  ['e-furuta', 'east', 'Furuta Shigenari (Oribe)', 'Furuta', 'infantry', 'regiment', 1000, null, 100, 50],
  ['e-yoriai', 'east', 'The yoriai-shū: Togawa, Inoko, Funakoshi, the Sakuma brothers, Okada, Hirano and others', 'Yoriai-shū', 'infantry', 'regiment', 1000, null, 100, 50],
  ['e-arima-noriyori', 'east', 'Arima Noriyori', 'Arima N.', 'infantry', 'battalion', 300, null, 45, 35],
  ['e-wakebe', 'east', 'Wakebe Mitsuyoshi', 'Wakebe', 'infantry', 'battalion', 300, null, 45, 35],
  ['e-ikeda', 'east', 'Ikeda Terumasa, facing Nangūsan', 'Ikeda', 'infantry', 'brigade', 6500, null, 370, 90],
  ['e-asano', 'east', 'Asano Yoshinaga, facing Nangūsan', 'Asano', 'infantry', 'brigade', 5000, null, 310, 80],
  ['e-yamauchi', 'east', 'Yamauchi Kazutoyo, reserve against Nangūsan', 'Yamauchi', 'infantry', 'brigade', 2600, null, 195, 65],
  ['e-arima-toyouji', 'east', 'Arima Toyouji, reserve against Nangūsan', 'Arima T.', 'infantry', 'regiment', 2200, null, 175, 65],
  // The West.
  ['w-shima', 'west', "Shima Sakon, Ishida's front, behind the palisades", 'Shima', 'infantry', 'regiment', 1000, 'shima-sakon', 100, 50],
  ['w-gamo', 'west', "Gamō Yorisato, Ishida's front", 'Gamō', 'infantry', 'regiment', 1000, 'gamo-yorisato', 100, 50],
  ['w-ishida', 'west', 'Ishida Mitsunari, main body', 'Ishida', 'infantry', 'brigade', 4700, 'ishida-mitsunari', 295, 80],
  ['w-ishida-right', 'west', 'Oda Nobutaka, Itō Morimasa, Kishida Tadauji, the yellow-hooded guards and the Osaka bow and gun men', 'Ishida right', 'infantry', 'regiment', 2200, null, 175, 65],
  ['w-toyohisa', 'west', 'Shimazu Toyohisa, the Shimazu front', 'Toyohisa', 'infantry', 'battalion', 500, 'shimazu-toyohisa', 60, 40],
  ['w-yamada', 'west', 'Yamada Arinaga, the Shimazu right', 'Yamada', 'infantry', 'battalion', 300, null, 45, 35],
  ['w-yoshihiro', 'west', 'Shimazu Yoshihiro, main body, with Chōjuin Moriatsu', 'Shimazu', 'infantry', 'regiment', 700, 'shimazu-yoshihiro', 80, 45],
  ['w-konishi-1', 'west', 'Konishi Yukinaga, front body', 'Konishi 1', 'infantry', 'regiment', 1000, 'konishi-yukinaga', 100, 50],
  ['w-konishi-2', 'west', 'Konishi Yukinaga, main body', 'Konishi', 'infantry', 'regiment', 1900, 'konishi-yukinaga', 155, 60],
  ['w-ukita-1', 'west', 'Ukita front, first line, under Akashi Teruzumi', 'Akashi', 'infantry', 'brigade', 2500, 'akashi-teruzumi', 190, 65],
  ['w-ukita-2', 'west', 'Ukita front, second line', 'Ukita 2', 'infantry', 'brigade', 2500, 'akashi-teruzumi', 190, 65],
  ['w-ukita-3', 'west', 'Ukita Hideie, main body, with his 550 guns', 'Ukita', 'infantry', 'brigade', 3000, 'ukita-hideie', 215, 70],
  ['w-ukita-4', 'west', 'Ukita rear, with the baggage', 'Ukita rear', 'infantry', 'regiment', 2000, 'ukita-hideie', 160, 60],
  ['w-kawajiri', 'west', 'Kawajiri Hidenaga, Kasuya Takenori and others', 'Kawajiri', 'infantry', 'battalion', 660, null, 75, 45],
  ['w-otani-front', 'west', 'Ōtani Yoshikatsu, the Ōtani front', 'Ō. Yoshikatsu', 'infantry', 'battalion', 600, null, 70, 45],
  ['w-kinoshita', 'west', 'Kinoshita Yoritsugu', 'Kinoshita', 'infantry', 'regiment', 700, null, 80, 45],
  ['w-hiratsuka', 'west', 'Hiratsuka Tamehiro', 'Hiratsuka', 'infantry', 'battalion', 360, 'hiratsuka-tamehiro', 50, 35],
  ['w-toda', 'west', 'Toda Katsushige', 'Toda', 'infantry', 'battalion', 500, 'toda-katsushige', 60, 40],
  ['w-otani', 'west', 'Ōtani Yoshitsugu, his 600 picked men, set against Matsuoyama', 'Ōtani', 'infantry', 'battalion', 600, 'otani-yoshitsugu', 70, 45],
  ['w-wakisaka', 'west', 'Wakisaka Yasuharu', 'Wakisaka', 'infantry', 'regiment', 1200, 'wakisaka-yasuharu', 115, 50],
  ['w-kutsuki', 'west', 'Kutsuki Mototsuna', 'Kutsuki', 'infantry', 'battalion', 600, null, 70, 45],
  ['w-ogawa', 'west', 'Ogawa Suketada and his son Suketada', 'Ogawa', 'infantry', 'brigade', 2500, null, 190, 65],
  ['w-akaza', 'west', 'Akaza Naoyasu', 'Akaza', 'infantry', 'battalion', 600, null, 70, 45],
  ['w-kob-hiraoka', 'west', 'Kobayakawa Hideaki, left head (Hiraoka Yorikatsu)', 'Hiraoka', 'infantry', 'regiment', 2000, 'kobayakawa-hideaki', 160, 60],
  ['w-kob-inaba', 'west', 'Kobayakawa Hideaki, right head (Inaba Masanari)', 'Inaba', 'infantry', 'regiment', 2000, 'kobayakawa-hideaki', 160, 60],
  ['w-kob-matsuno', 'west', 'Kobayakawa Hideaki, Matsuno Shigemoto (who would not attack)', 'Matsuno', 'infantry', 'regiment', 1000, null, 100, 50],
  ['w-kob-main', 'west', 'Kobayakawa Hideaki and his hatamoto', 'Kobayakawa', 'infantry', 'brigade', 3000, 'kobayakawa-hideaki', 215, 70],
  ['w-mori-1', 'west', 'Mōri Hidemoto', 'Mōri', 'infantry', 'brigade', 4500, 'mori-hidemoto', 285, 80],
  ['w-mori-2', 'west', 'Mōri Hidemoto, second body', 'Mōri 2', 'infantry', 'brigade', 4500, 'mori-hidemoto', 285, 80],
  ['w-kikkawa', 'west', 'Kikkawa Hiroie, with Fukuhara Hirotoshi', 'Kikkawa', 'infantry', 'brigade', 3000, 'kikkawa-hiroie', 215, 70],
  ['w-ankokuji', 'west', 'Ankokuji Ekei', 'Ankokuji', 'infantry', 'regiment', 1800, 'ankokuji-ekei', 150, 60],
  ['w-natsuka', 'west', 'Natsuka Masaie', 'Natsuka', 'infantry', 'regiment', 1000, 'natsuka-masaie', 100, 50],
  ['w-chosokabe', 'west', 'Chōsokabe Morichika', 'Chōsokabe', 'infantry', 'brigade', 5000, 'chosokabe-morichika', 310, 80],
  // The same bodies after they turned.
  ['e-kob-hiraoka', 'east', 'Kobayakawa Hideaki, left head (Hiraoka Yorikatsu), turned against the West', 'Hiraoka', 'infantry', 'regiment', 2000, 'kobayakawa-hideaki', 160, 60],
  ['e-kob-inaba', 'east', 'Kobayakawa Hideaki, right head (Inaba Masanari), turned against the West', 'Inaba', 'infantry', 'regiment', 2000, 'kobayakawa-hideaki', 160, 60],
  ['e-kob-main', 'east', 'Kobayakawa Hideaki and his hatamoto, turned against the West', 'Kobayakawa', 'infantry', 'brigade', 3000, 'kobayakawa-hideaki', 215, 70],
  ['e-wakisaka', 'east', 'Wakisaka Yasuharu, turned against the West', 'Wakisaka', 'infantry', 'regiment', 1200, 'wakisaka-yasuharu', 115, 50],
  ['e-kutsuki', 'east', 'Kutsuki Mototsuna, turned against the West', 'Kutsuki', 'infantry', 'battalion', 600, null, 70, 45],
  ['e-ogawa', 'east', 'Ogawa Suketada and his son, turned against the West', 'Ogawa', 'infantry', 'brigade', 2500, null, 190, 65],
  ['e-akaza', 'east', 'Akaza Naoyasu, turned against the West', 'Akaza', 'infantry', 'battalion', 600, null, 70, 45],
];
const META = new Map(UNITS.map((u) => [u[0], u]));
const FR = (id) => META.get(id)[8], DP = (id) => META.get(id)[9], MEN = (id) => META.get(id)[6];
/** A column on the road: 25 m wide, about 8 men to a metre of road (a long column drawn shorter than it was: no more than 300 m). */
const colD = (id) => Math.max(50, Math.min(300, Math.round(MEN(id) / 8)));

// ---- Track points: [minutes, [x, y], facing|null, frontage, depth, state, note?, strength?].
const TR = new Map(UNITS.map((u) => [u[0], []]));
const last = (id) => TR.get(id).reduce((a, b) => (b[0] >= a[0] ? b : a));
/** A point; frontage and depth default to the unit's line. */
function pt(id, t, at, facing, state, { note = null, strength = null, fr = FR(id), d = DP(id) } = {}) {
  TR.get(id).push([typeof t === 'string' ? mn(t) : Math.round(t), at, facing, fr, d, state, note, strength]);
}
/** A point in column. */
const cpt = (id, t, at, state = 'moving', note = null) => pt(id, t, at, null, state, { fr: 25, d: colD(id), note });
/** Holds a unit formed at a place from t0 to t1. */
const hold = (id, t0, t1, at, facing, o = {}) => { pt(id, t0, at, facing, 'formed', o); pt(id, t1, at, facing, 'formed'); };

// ---- The roads (geometry.mjs ROADS, as routed there), in metres.
const RD = Object.fromEntries(Object.entries(JSON.parse(readFileSync(here('downloads/roads.json'), 'utf8'))).map(([k, l]) => [k, l.map(M)]));
const near = (l, p) => { let bi = 0, bd = Infinity; l.forEach((q, i) => { const d = dist(q, p); if (d < bd) { bd = d; bi = i; } }); return bi; };
/** The part of road `name` between the vertices nearest a and b, in the order a to b. */
const piece = (name, a, b) => { const l = RD[name], i = near(l, a), j = near(l, b); return i <= j ? l.slice(i, j + 1) : l.slice(j, i + 1).reverse(); };
const chain = (...parts) => { const out = []; for (const p of parts) for (const q of p) if (!out.length || dist(out.at(-1), q) > 1) out.push(q); return out; };
const plen = (l) => { let s = 0; for (let i = 1; i < l.length; i++) s += dist(l[i - 1], l[i]); return s; };
/** How far along path l the vertex nearest p is. */
const sAt = (l, p) => plen(l.slice(0, near(l, p) + 1));
function alongP(l, s) {
  if (s <= 0) return l[0];
  for (let i = 1; i < l.length; i++) { const d = dist(l[i - 1], l[i]); if (s <= d) return mid(l[i - 1], l[i], s / d); s -= d; }
  return l.at(-1);
}
/** A path moved d metres to its right (as walked). */
const shift = (l, d) => l.map((p, i) => off(p, bearing(l[Math.max(0, i - 1)], l[Math.min(l.length - 1, i + 1)]) + 90, d));
/** How far each unit's centre marches behind the head of its body. */
function backs(list, gap = 40) { const b = new Map(); let s = 0; for (const [id] of list) { s += colD(id) / 2; b.set(id, s); s += colD(id) / 2 + gap; } return b; }
/** The path a unit of a body takes: the trunk, its own way, its place. */
const pathOf = (trunk, [, dest, , opt = {}]) => chain(trunk, opt.via || [], dest ? [dest] : []);
/**
 * A body of units marching one behind another along `trunk` and then each to its own place: the head of the
 * first is at the trunk's start at t0; v metres a minute. Each unit forms at its place (`dest`, facing `f`)
 * `settle` minutes after it gets there.
 */
function march(trunk, t0, v, list, { gap = 40, step = 5, settle = 12 } = {}) {
  const B = backs(list, gap);
  for (const u of list) {
    const [id, dest, f] = u, back = B.get(id), path = pathOf(trunk, u), Lp = plen(path);
    const tIn = t0 + back / v, tOut = t0 + (Lp + back) / v;
    for (let t = Math.ceil(tIn); t < tOut - 1; t += step) cpt(id, t, alongP(path, v * (t - t0) - back));
    cpt(id, tOut, path.at(-1));
    if (dest && f != null) pt(id, tOut + settle, dest, f, 'formed');
  }
}
/** The t0 at which unit `id` of a body reaches the end of its path at time `t`. */
const t0For = (trunk, v, list, id, t) => { const u = list.find((x) => x[0] === id); return t - (plen(pathOf(trunk, u)) + backs(list).get(id)) / v; };

// ---- Places (topography.md 1; geometry.mjs).
const EDGE_E = RD.nakasendo.at(-1), EDGE_K = RD.kurihara.at(-1);
const CROSS = L(136.4677, 35.3618);        // the post station's crossroads: the Nakasendō and the Ise road
const HACHIMAN = L(136.4768, 35.3643);     // where the Hokkoku road leaves the Nakasendō
const MAKITA = L(136.4880, 35.3420);
const KOSEKI = L(136.4590, 35.3712);
const UTOZAKA = L(136.4812, 35.3512);
const POS = {
  // East, as at about 07:30 (markers; the centre is a guess between the Ii marker and the Konishi).
  'e-ieyasu-van': [L(136.4855, 35.3651), 270], 'e-ieyasu-hq': [L(136.48866, 35.36549), 270], 'e-ieyasu-rear': [L(136.4925, 35.3667), 270],
  'e-ii-1': [L(136.46828, 35.36361), 285], 'e-ii-2': [L(136.4703, 35.3643), 285], 'e-tadayoshi': [L(136.4700, 35.3625), 285],
  'e-honda': [L(136.4805, 35.3598), 200],
  'e-fukushima-1': [L(136.4603, 35.3601), 320], 'e-fukushima-2': [L(136.4619, 35.3591), 315], 'e-fukushima-3': [L(136.4631, 35.3578), 315],
  'e-todo': [L(136.4640, 35.3570), 265], 'e-kyogoku': [L(136.4652, 35.3558), 265], 'e-terasawa': [L(136.4651, 35.3600), 290],
  'e-oda-yuraku': [L(136.4630, 35.3633), 290], 'e-furuta': [L(136.4617, 35.3645), 290], 'e-yoriai': [L(136.4646, 35.3624), 290],
  'e-arima-noriyori': [L(136.4663, 35.3640), 290], 'e-wakebe': [L(136.4662, 35.3618), 290],
  'e-tanaka': [L(136.46570, 35.36519), 310], 'e-kato': [L(136.4652, 35.3678), 300], 'e-tsutsui': [L(136.4712, 35.3658), 300],
  'e-ikoma': [L(136.4660, 35.3696), 295], 'e-hosokawa': [L(136.46788, 35.36835), 295], 'e-kanamori': [L(136.4683, 35.3710), 290],
  'e-kuroda': [L(136.47066, 35.36942), 290], 'e-takenaka': [L(136.4718, 35.3706), 290], 'e-kuroda-flank': [L(136.4700, 35.3700), 290],
  'e-yamauchi': [L(136.4965, 35.3640), 165], 'e-arima-toyouji': [L(136.5012, 35.3657), 170], 'e-asano': [L(136.5110, 35.3680), 190], 'e-ikeda': [L(136.5232, 35.3672), 210],
  // West (markers; Gamō, Toda and the second lines beside them).
  'w-shima': [L(136.45969, 35.37115), 125], 'w-gamo': [L(136.4607, 35.3698), 125], 'w-ishida': [L(136.4572, 35.3735), 110], 'w-ishida-right': [L(136.4597, 35.3765), 130],
  'w-toyohisa': [L(136.4607, 35.3667), 125], 'w-yamada': [L(136.4598, 35.3655), 125], 'w-yoshihiro': [L(136.4585, 35.3676), 125],
  'w-konishi-1': [L(136.4596, 35.3641), 105], 'w-konishi-2': [L(136.45800, 35.36595), 105],
  'w-ukita-1': [L(136.4588, 35.3624), 115], 'w-ukita-2': [L(136.4570, 35.3627), 152], 'w-ukita-3': [L(136.45495, 35.36282), 110], 'w-ukita-4': [L(136.4532, 35.3637), 110],
  'w-kawajiri': [L(136.4580, 35.3604), 120],
  'w-hiratsuka': [L(136.45390, 35.36028), 100], 'w-toda': [L(136.4541, 35.3588), 100], 'w-otani-front': [L(136.4545, 35.3572), 95], 'w-kinoshita': [L(136.4549, 35.3558), 95],
  'w-otani': [L(136.45058, 35.36012), 167],
  'w-wakisaka': [L(136.4592, 35.3542), 30], 'w-kutsuki': [L(136.4606, 35.3531), 30], 'w-ogawa': [L(136.4575, 35.3529), 30], 'w-akaza': [L(136.4578, 35.3545), 30],
  'w-kob-main': [L(136.45432, 35.34708), 350], 'w-kob-hiraoka': [L(136.4527, 35.3490), 350], 'w-kob-inaba': [L(136.4561, 35.3489), 10], 'w-kob-matsuno': [L(136.4550, 35.3455), 350],
  'w-mori-1': [L(136.51749, 35.34693), 330], 'w-mori-2': [L(136.5128, 35.3478), 330], 'w-kikkawa': [L(136.51916, 35.36106), 315], 'w-ankokuji': [L(136.52233, 35.35852), 330],
  'w-natsuka': [L(136.53760, 35.34539), 330], 'w-chosokabe': [L(136.53888, 35.33547), 300],
};
const at = (id) => POS[id][0], fc = (id) => POS[id][1];
const START = mn('p21:00'), END = mn('17:30');

// ======================= The night: the West marches from Ōgaki =======================
// By Noguchi onto the Makita road, round the south side of Nangūsan, steering by Chōsokabe's fires on
// Kuriharayama (chronology.md A5), up the Ise road to the post station, and out to the places of NS image 0112.
const WEST_TRUNK = chain(piece('kurihara', EDGE_K, MAKITA), piece('ise', MAKITA, CROSS));
const V_NIGHT = 58;
// Ishida's men: at Sekigahara at 01:00, Koseki taken, Sasaoyama held, Shima and Gamō in front behind the palisades.
{
  const trunk = chain(WEST_TRUNK, [CROSS, L(136.4650, 35.3640)], piece('hokkoku', L(136.4628, 35.3667), KOSEKI));
  // Ishida's own body first, to the hill; Shima and Gamō last, to the front.
  const list = [['w-ishida-right', at('w-ishida-right'), fc('w-ishida-right'), { via: [L(136.4585, 35.3745)] }], ['w-ishida', at('w-ishida'), fc('w-ishida'), { via: [L(136.4585, 35.3730)] }],
    ['w-shima', at('w-shima'), fc('w-shima')], ['w-gamo', at('w-gamo'), fc('w-gamo')]];
  march(trunk, t0For(trunk, V_NIGHT, list, 'w-ishida', mn('01:15')), V_NIGHT, list);
}
// Shimazu at Koike at 04:00, 1.5 chō to Ishida's right.
{
  const trunk = chain(WEST_TRUNK, [CROSS, L(136.4640, 35.3645)]);
  const list = [['w-yamada', at('w-yamada'), fc('w-yamada')], ['w-toyohisa', at('w-toyohisa'), fc('w-toyohisa')], ['w-yoshihiro', at('w-yoshihiro'), fc('w-yoshihiro')]];
  march(trunk, t0For(trunk, V_NIGHT, list, 'w-yoshihiro', mn('04:00')), V_NIGHT, list);
}
// Konishi next, on Shimazu's right, below North Tenmanyama.
{
  const trunk = chain(WEST_TRUNK, [CROSS, L(136.4630, 35.3628)]);
  const list = [['w-konishi-2', at('w-konishi-2'), fc('w-konishi-2'), { via: [L(136.4600, 35.3640)] }], ['w-konishi-1', at('w-konishi-1'), fc('w-konishi-1')]];
  march(trunk, t0For(trunk, V_NIGHT, list, 'w-konishi-1', mn('04:35')), V_NIGHT, list);
}
// Ukita last: his rear and baggage still at the crossroads at first light, when the Eastern van runs into it.
{
  const trunk = chain(WEST_TRUNK, piece('nakasendo', CROSS, L(136.4583, 35.3591)));
  const list = [['w-ukita-3', at('w-ukita-3'), fc('w-ukita-3'), { via: [L(136.4560, 35.3600)] }], ['w-ukita-2', at('w-ukita-2'), fc('w-ukita-2'), { via: [L(136.4575, 35.3605)] }],
    ['w-ukita-1', at('w-ukita-1'), fc('w-ukita-1')], ['w-kawajiri', at('w-kawajiri'), fc('w-kawajiri')],
    ['w-ukita-4', at('w-ukita-4'), fc('w-ukita-4'), { via: [L(136.4560, 35.3600), L(136.4530, 35.3612), L(136.4520, 35.3627)] }]];
  const t0 = mn('05:40') - (sAt(trunk, CROSS) + backs(list, 80).get('w-ukita-4')) / V_NIGHT;
  march(trunk, t0, V_NIGHT, list, { gap: 80 });
}

// Already in place: Ōtani's men at Yamanaka, Kobayakawa on Matsuoyama since the 14th, the four at Hirano, the Mōri and the others on Nangūsan.
for (const id of ['w-hiratsuka', 'w-toda', 'w-otani-front', 'w-kinoshita', 'w-otani', 'w-wakisaka', 'w-kutsuki', 'w-ogawa', 'w-akaza', 'w-kob-main', 'w-kob-hiraoka', 'w-kob-inaba', 'w-kob-matsuno',
  'w-mori-1', 'w-mori-2', 'w-kikkawa', 'w-ankokuji', 'w-natsuka', 'w-chosokabe']) pt(id, START, at(id), fc(id), 'formed');

// ======================= Before dawn: the East marches from Akasaka =======================
// From 03:00 along the Nakasendō in two columns, Fukushima leading the left and Kuroda the right; Katō, Tōdō and the others
// behind; Tadayoshi and Ii in the centre; Honda to cover the Makita road (chronology.md A6). The head reaches the crossroads at
// first light, about 05:45 (A7).
const V_EAST = 62;
{
  // Each unit goes to a place short of (east of) those that went before it, so none crosses ground already taken; Ii and
  // Tadayoshi, the Tokugawa men, come last, ahead of Ieyasu. South of the road by a lane below the post station, north of it straight.
  const S0 = L(136.4722, 35.3600), trunk = piece('nakasendo', EDGE_E, L(136.4740, 35.3638));
  const list = [
    ['e-fukushima-1', null, null, { via: [CROSS] }],
    ['e-fukushima-2', at('e-fukushima-2'), fc('e-fukushima-2'), { via: [S0] }],
    ['e-fukushima-3', at('e-fukushima-3'), fc('e-fukushima-3'), { via: [S0] }],
    ['e-todo', at('e-todo'), fc('e-todo'), { via: [S0, L(136.4690, 35.3575)] }],
    ['e-kyogoku', at('e-kyogoku'), fc('e-kyogoku'), { via: [S0, L(136.4695, 35.3560)] }],
    ['e-terasawa', at('e-terasawa'), fc('e-terasawa'), { via: [S0] }],
    ['e-furuta', at('e-furuta'), fc('e-furuta'), { via: [L(136.4700, 35.3655)] }],
    ['e-oda-yuraku', at('e-oda-yuraku'), fc('e-oda-yuraku'), { via: [L(136.4700, 35.3652)] }],
    ['e-yoriai', at('e-yoriai'), fc('e-yoriai'), { via: [L(136.4705, 35.3648)] }],
    ['e-wakebe', at('e-wakebe'), fc('e-wakebe'), { via: [S0] }],
    ['e-arima-noriyori', at('e-arima-noriyori'), fc('e-arima-noriyori'), { via: [L(136.4710, 35.3652)] }],
    ['e-ii-1', at('e-ii-1'), fc('e-ii-1'), { via: [L(136.4715, 35.3640)] }],
    ['e-tadayoshi', at('e-tadayoshi'), fc('e-tadayoshi')],
    ['e-ii-2', at('e-ii-2'), fc('e-ii-2')],
  ];
  march(trunk, t0For(trunk, V_EAST, list, 'e-fukushima-1', mn('05:45')), V_EAST, list);
}
// Fukushima's van halts at the crossroads, where it has run into Ukita's rear in the fog; it forms when the West has drawn off.
{
  const tc = mn('05:45'), id = 'e-fukushima-1', tr = TR.get(id);
  tr.splice(tr.indexOf(last(id)), 1);
  cpt(id, tc, CROSS, 'engaged', "In the fog the van runs into Ukita's baggage at the crossroads");
  pt(id, tc + 12, CROSS, 270, 'engaged');
  pt(id, tc + 20, CROSS, 270, 'formed');
  pt(id, tc + 35, CROSS, 270, 'formed');
  pt(id, tc + 55, at(id), fc(id), 'formed');
}
// The right column on the fields north of the road, to the hills facing Ishida.
{
  // Up a lane east of Okayama, each unit then west to its place; the order keeps each off ground already taken.
  const trunk = shift(piece('nakasendo', EDGE_E, HACHIMAN), 90), X = 136.4745;
  const lane = (lat, ...more) => ({ via: [L(X, 35.3652), L(X, lat), ...more] });
  const list = [['e-kuroda', at('e-kuroda'), fc('e-kuroda'), lane(35.3694)], ['e-takenaka', at('e-takenaka'), fc('e-takenaka'), lane(35.3706)],
    ['e-hosokawa', at('e-hosokawa'), fc('e-hosokawa'), lane(35.3684)], ['e-kato', at('e-kato'), fc('e-kato'), lane(35.3672, L(136.4665, 35.3672))],
    ['e-tanaka', at('e-tanaka'), fc('e-tanaka'), { via: [L(X, 35.3652)] }], ['e-tsutsui', at('e-tsutsui'), fc('e-tsutsui'), lane(35.3658)],
    ['e-ikoma', at('e-ikoma'), fc('e-ikoma'), lane(35.3713, L(136.4690, 35.3713))], ['e-kanamori', at('e-kanamori'), fc('e-kanamori'), lane(35.3711)]];
  march(trunk, mn('05:38') - plen(trunk) / V_EAST, V_EAST, list);
}
// The four set against Nangūsan, to Nogami and Tarui; Honda behind them, to Tsuzuraike, covering the Makita road.
march(piece('nakasendo', EDGE_E, L(136.4990, 35.3688)), mn('04:30'), V_EAST, [
  ['e-yamauchi', at('e-yamauchi'), fc('e-yamauchi')], ['e-arima-toyouji', at('e-arima-toyouji'), fc('e-arima-toyouji')],
]);
march(piece('nakasendo', EDGE_E, L(136.5250, 35.3712)), mn('04:47'), V_EAST, [
  ['e-asano', at('e-asano'), fc('e-asano'), { via: [L(136.5150, 35.3708)] }], ['e-ikeda', at('e-ikeda'), fc('e-ikeda')],
]);
march(piece('nakasendo', EDGE_E, L(136.4840, 35.3650)), mn('05:05'), V_EAST, [['e-honda', at('e-honda'), fc('e-honda')]]);
// Ieyasu rides out from Okayama at 05:15 "as the east grew pale" and halts on Momokubariyama at about 07:00 (A6, B1).
march(piece('nakasendo', EDGE_E, L(136.4930, 35.3676)), mn('05:35'), 80, [
  ['e-ieyasu-van', at('e-ieyasu-van'), fc('e-ieyasu-van')], ['e-ieyasu-hq', at('e-ieyasu-hq'), fc('e-ieyasu-hq')],
  ['e-ieyasu-rear', at('e-ieyasu-rear'), fc('e-ieyasu-rear')],
], { settle: 10, gap: 90 });

// Ukita's rear and the Eastern van: Fuwa Kuzaemon's fight with Ozeki's men at first light (A7).
{
  const tr = TR.get('w-ukita-4');
  for (const p of tr) if (p[0] >= mn('05:34') && p[0] <= mn('06:00') && p[5] === 'moving') p[5] = 'engaged';
  const p = tr.filter((q) => q[0] >= mn('05:34')).sort((a, b) => a[0] - b[0])[0];
  if (p) p[6] = "Fuwa Kuzaemon's men hold off Fukushima's in the fog and cut their way out";
}

// ======================= The battle, 08:00-13:00 =======================
/** A unit fighting at a place that moves: [time, place, facing, note?, strength?], each `engaged` but the last (`state`). */
/** A fight: each step a surge forward or a fall back at about 30 m a minute; between surges the line stands where it is. */
const fight = (id, steps, state = 'engaged') => steps.forEach(([t, p, f, note, strength], i) => {
  const tm = typeof t === 'string' ? mn(t) : t, q = last(id), go = Math.max(4, Math.ceil(dist(q[1], p) / 30));
  if (i > 0 && tm - go > q[0] + 2) pt(id, tm - go, q[1], q[2], 'engaged');
  pt(id, tm, p, f, i === steps.length - 1 ? state : 'engaged', { note, strength });
});

// --- Ukita against Fukushima and Ii: Ii and Tadayoshi's 30 horse fire first (about 08:00); Fukushima's 800 guns; Akashi drives
// Fukushima back several chō and the flags sway two or three times (B2, B3).
const A0 = at('w-ukita-1'), AXIS = bearing(A0, at('e-fukushima-1'));              // from Akashi toward Fukushima
const cU = (k) => off(A0, AXIS, k);                                                  // a contact line k m in front of Akashi's start
const NU = (k) => off(cU(k), AXIS - 90, 190);                                        // the north end of that line
{
  const sway = [['08:05', 105], ['08:30', 330], ['08:50', 120], ['09:15', 300], ['09:40', 110], ['10:10', 230], ['10:40', 100], ['11:20', 160], ['12:00', 90], ['12:40', 120], ['13:00', 80]];
  // Akashi's line stands 55 m short of the contact line; Fukushima's first sonae 50 m beyond it.
  pt('w-ukita-1', '07:58', A0, AXIS, 'formed');
  fight('w-ukita-1', sway.map(([t, k], i) => [t, cU(k - 55), AXIS, i === 1 ? 'Akashi drives Fukushima back several chō' : null]));
  pt('e-fukushima-1', '07:59', at('e-fukushima-1'), fc('e-fukushima-1'), 'formed');
  fight('e-fukushima-1', sway.map(([t, k], i) => [t, cU(k + 50), AXIS + 180, i === 0 ? "Fukushima's 800 guns open on the Ukita" : i === 2 ? 'Fukushima comes on again; the flags sway two or three times' : null]));
  hold('w-ukita-2', '07:58', '13:00', at('w-ukita-2'), fc('w-ukita-2'));   // the second line stays; Akashi never falls back past his start
  // Fukushima's second sonae on the left of the first, the third behind.
  const left = (k, s) => off(cU(k), AXIS + 90, s);
  pt('e-fukushima-2', '08:00', at('e-fukushima-2'), fc('e-fukushima-2'), 'formed');
  fight('e-fukushima-2', sway.map(([t, k]) => [t, left(k + 120, 140), AXIS + 180]));
  pt('e-fukushima-3', '08:05', at('e-fukushima-3'), fc('e-fukushima-3'), 'formed');
  pt('e-fukushima-3', '08:45', at('e-fukushima-3'), fc('e-fukushima-3'), 'formed');
  fight('e-fukushima-3', sway.slice(3).map(([t, k]) => [t, left(k + 260, 140), AXIS + 180]), 'formed');
  // Kawajiri on Ukita's right, by the Nakasendō.
  const KJ = at('w-kawajiri');
  pt('w-kawajiri', '08:05', KJ, fc('w-kawajiri'), 'formed');
  fight('w-kawajiri', sway.slice(1).map(([t, k]) => [t, off(KJ, AXIS, Math.max(0, k - 150) * 0.6), AXIS]));
  hold('w-ukita-3', '06:50', '13:00', at('w-ukita-3'), fc('w-ukita-3'));
  hold('w-ukita-4', '07:00', '13:00', at('w-ukita-4'), fc('w-ukita-4'));
  // Ii and Tadayoshi with 30 horse ride past Fukushima's flank and fire on the Ukita; Ii's sonae follow onto Akashi's north end.
  const I0 = at('e-ii-1');
  pt('e-ii-horse', '07:48', I0, 270, 'moving', { note: "Ii and Tadayoshi ride out with about 30 horsemen past Fukushima's van" });
  pt('e-ii-horse', '08:00', off(cU(170), AXIS - 90, 130), AXIS + 180, 'engaged', { note: 'The first shots: they fire on the Ukita' });
  pt('e-ii-horse', '08:08', off(cU(180), AXIS - 90, 130), AXIS + 180, 'engaged');
  pt('e-ii-horse', '08:18', I0, 90, 'moving');
  pt('e-ii-horse', '08:20', I0, 90, 'gone');
  pt('e-ii-1', '08:12', I0, fc('e-ii-1'), 'formed');
  fight('e-ii-1', [['08:30', NU(150), AXIS + 180, "Ii's first and second sonae and their gunmen join Fukushima against the Ukita"], ['09:15', NU(170), AXIS + 180], ['10:10', NU(150), AXIS + 180], ['11:20', NU(130), AXIS + 180], ['12:40', NU(120), AXIS + 180], ['13:00', NU(110), AXIS + 180]]);
  pt('e-ii-2', '08:33', at('e-ii-2'), fc('e-ii-2'), 'formed');
  hold('e-ii-2', '08:46', '13:00', off(NU(320), AXIS - 90, 30), AXIS + 180);
  pt('e-tadayoshi', '08:36', at('e-tadayoshi'), fc('e-tadayoshi'), 'formed');
  fight('e-tadayoshi', sway.slice(2).map(([t, k]) => [t, off(cU(k + 330), AXIS - 90, 150), AXIS + 180]), 'formed');
  // Honda comes into the centre once the fog lifts (NS image 0117).
  pt('e-honda', '09:50', at('e-honda'), fc('e-honda'), 'formed');
  pt('e-honda', '10:00', at('e-honda'), 300, 'moving', { note: 'Honda Tadakatsu comes into the centre' });
  fight('e-honda', [['10:20', off(NU(250), AXIS - 90, 140), 285], ['11:20', off(NU(220), AXIS - 90, 140), 285], ['13:00', off(NU(200), AXIS - 90, 140), 285]]);
}

// --- Konishi against the Oda, Furuta, the yoriai-shū and Terasawa: his front breaks, the main body holds (B5).
{
  const K1 = at('w-konishi-1'), K2 = at('w-konishi-2'), ax = 105;
  pt('w-konishi-1', '08:05', K1, ax, 'formed');
  fight('w-konishi-1', [['08:15', off(K1, ax, 30), ax], ['08:55', off(K1, ax, 10), ax, "Konishi's front gives way to Terasawa and Togawa"], ['09:10', off(K2, ax + 180, 120), ax, null, 600]], 'formed');
  pt('w-konishi-1', '13:00', off(K2, ax + 180, 120), ax, 'formed');
  pt('w-konishi-2', '08:05', K2, ax, 'formed');
  fight('w-konishi-2', [['09:15', K2, ax], ['13:00', K2, ax]]);
  const cK = (k, s = 0) => off(off(K1, ax, k), ax + 90, s);
  // Two in front (the Oda, Furuta), two behind (the yoriai-shū under Togawa, then Terasawa), as Konishi's front is narrow.
  for (const [id, s, deep, t0] of [['e-oda-yuraku', -60, 0, '08:05'], ['e-furuta', 50, 0, '08:05'], ['e-yoriai', -20, 110, '08:10'], ['e-terasawa', -20, 220, '08:20']]) {
    pt(id, t0, at(id), fc(id), 'formed');
    fight(id, [['08:30', cK(120 + deep, s), ax + 180], ['09:05', cK(80 + deep, s), ax + 180], ['09:30', cK(-60 + deep, s), ax + 180], ['11:00', cK(-50 + deep, s), ax + 180], ['13:00', cK(-60 + deep, s), ax + 180]]);
  }
  hold('e-arima-noriyori', '07:30', '13:00', at('e-arima-noriyori'), fc('e-arima-noriyori'));
  hold('e-wakebe', '07:30', '13:00', at('e-wakebe'), fc('e-wakebe'));
}

// --- Ishida's front, Shima and Gamō behind the palisades, against Tanaka, Katō, Ikoma, Hosokawa, Kanamori and Tsutsui; Kuroda's
// party round Iwateyama strikes Shima's flank and Shima is shot (B4). Ishida holds 7 or 8 rounds into the afternoon.
{
  const S = at('w-shima'), G = at('w-gamo'), ax = 125;
  hold('w-shima', '02:00', '08:00', S, ax);
  fight('w-shima', [['08:10', S, ax], ['08:25', S, ax, "Shima Sakon is shot by Kuroda's gunmen and carried off", 700], ['13:30', S, ax]]);
  hold('w-gamo', '02:00', '08:00', G, ax);
  fight('w-gamo', [['08:10', G, ax], ['13:30', G, ax]]);
  hold('w-ishida', '02:00', '13:30', at('w-ishida'), fc('w-ishida'));
  hold('w-ishida-right', '02:30', '13:30', at('w-ishida-right'), fc('w-ishida-right'));
  const cS = (k, s) => off(off(mid(S, G), ax, k), ax + 90, s);   // in front of the palisades
  for (const [id, s, t0] of [['e-tanaka', 200, '08:00'], ['e-kato', 40, '08:05'], ['e-ikoma', -110, '08:00'], ['e-hosokawa', -60, '08:20'], ['e-kanamori', -200, '08:25'], ['e-tsutsui', 200, '08:40']]) {
    const deep = { 'e-hosokawa': 120, 'e-kanamori': 120, 'e-tanaka': 70, 'e-tsutsui': 200 }[id] || 0;
    pt(id, t0, at(id), fc(id), id === 'e-tanaka' ? 'engaged' : 'formed');
    const steps = [['08:30', cS(130 + deep, s), ax + 180], ['09:00', cS(100 + deep, s), ax + 180], ['10:00', cS(150 + deep, s), ax + 180], ['11:00', cS(105 + deep, s), ax + 180], ['12:00', cS(140 + deep, s), ax + 180], ['13:30', cS(100 + deep, s), ax + 180]];
    if (id === 'e-tanaka') steps.splice(1, 0, ['08:45', cS(330, s), ax + 180, 'Tanaka goes out ahead and is thrown back more than a chō']);
    if (id === 'e-ikoma') steps[0][3] = 'Ikoma leads the first push and is driven back by Shima Sakon and a large gun';
    fight(id, steps.filter((st) => mn(st[0]) > mn(t0)));
  }
  // Kuroda's picked party round the foot of Iwateyama by the Aikawa to Shima's flank.
  const KF = at('e-kuroda-flank');
  pt('e-kuroda-flank', '07:45', KF, 300, 'moving', { note: "Kuroda's picked party sets off round the foot of Iwateyama, guided by Takenaka's men" });
  pt('e-kuroda-flank', '08:00', L(136.4660, 35.3745), 250, 'moving');
  pt('e-kuroda-flank', '08:10', off(S, 40, 210), 220, 'engaged');
  pt('e-kuroda-flank', '08:25', off(S, 40, 190), 220, 'engaged', { note: "From a knoll Suga Rokunosuke's gunmen shoot Shima Sakon" });
  pt('e-kuroda-flank', '08:45', off(S, 40, 200), 220, 'moving');
  pt('e-kuroda-flank', '09:05', KF, 290, 'moving');
  pt('e-kuroda-flank', '09:08', KF, 290, 'gone');
  hold('e-kuroda', '06:30', '13:30', at('e-kuroda'), fc('e-kuroda'));
  hold('e-takenaka', '06:30', '13:30', at('e-takenaka'), fc('e-takenaka'));
}

// --- Ōtani's front against Tōdō and Kyōgoku: it crosses the Fujikawa and nearly throws them back (B5).
{
  const ax = 95, OF = at('w-otani-front'), KN = at('w-kinoshita');
  pt('w-otani-front', '08:00', OF, ax, 'formed'); pt('w-kinoshita', '08:00', KN, ax, 'formed');
  fight('w-otani-front', [['08:15', OF, ax], ['08:50', off(OF, ax, 260), ax, "Ōtani's front crosses the Fujikawa"], ['09:30', off(OF, ax, 120), ax], ['10:30', off(OF, ax, 40), ax], ['12:00', OF, ax], ['12:40', OF, ax]]);
  fight('w-kinoshita', [['08:15', KN, ax], ['08:50', off(KN, ax, 240), ax], ['09:30', off(KN, ax, 110), ax], ['10:30', off(KN, ax, 30), ax], ['12:00', KN, ax], ['12:40', KN, ax]]);
  const cO = (k, s) => off(off(mid(OF, KN), ax, k), ax + 90, s);
  for (const [id, s] of [['e-todo', -90], ['e-kyogoku', 60]]) {
    pt(id, '08:00', at(id), fc(id), 'formed');
    fight(id, [['08:15', cO(110, s), ax + 180, id === 'e-todo' ? "Tōdō and Kyōgoku attack Ōtani's front across the Fujikawa" : null], ['08:50', cO(360, s), ax + 180, id === 'e-todo' ? 'Thrown back almost to where they started' : null], ['09:30', cO(230, s), ax + 180], ['10:30', cO(150, s), ax + 180], ['12:00', cO(110, s), ax + 180], ['12:40', cO(100, s), ax + 180]]);
  }
  hold('w-hiratsuka', '06:00', '11:55', at('w-hiratsuka'), fc('w-hiratsuka'));
  hold('w-toda', '06:00', '11:55', at('w-toda'), fc('w-toda'));
}

// --- The rest of the West's line stands: the Shimazu at Koike, refusing Ishida (B5); the four at Hirano; Nangūsan.
for (const id of ['w-yoshihiro', 'w-toyohisa', 'w-yamada']) hold(id, '04:40', '13:00', at(id), fc(id));
for (const id of ['w-mori-1', 'w-mori-2', 'w-kikkawa']) pt(id, '12:00', at(id), fc(id), 'formed');

// --- Ieyasu: after nine to the east end of the post station, at 11:00 3 or 4 chō further (B6).
const H1 = L(136.4790, 35.3648), H2 = L(136.4750, 35.3640);
{
  pt('e-ieyasu-hq', '09:15', at('e-ieyasu-hq'), 270, 'formed', { note: 'Told the Nangū troops will not come down, Ieyasu moves forward' });
  pt('e-ieyasu-hq', '09:40', H1, 270, 'formed');
  pt('e-ieyasu-hq', '11:00', H1, 270, 'formed');
  pt('e-ieyasu-hq', '11:20', H2, 270, 'formed');
  pt('e-ieyasu-van', '09:15', at('e-ieyasu-van'), 270, 'formed');
  pt('e-ieyasu-van', '09:40', off(H1, 270, 290), 270, 'formed');
  pt('e-ieyasu-van', '11:00', off(H1, 270, 290), 270, 'formed');
  pt('e-ieyasu-van', '11:20', off(H2, 255, 300), 270, 'formed');
  hold('e-ieyasu-rear', '07:30', END, at('e-ieyasu-rear'), fc('e-ieyasu-rear'));
  for (const id of ['e-yamauchi', 'e-arima-toyouji']) pt(id, END, at(id), fc(id), 'formed');
}

// ======================= Noon: Kobayakawa comes down; the four turn =======================
// Hiraoka and Inaba lead, 600 guns firing on Ōtani; Ōtani's 600 with Toda and Hiratsuka throw them back 5 chō; the main body comes
// down and is thrown back again; on Tōdō's flag the four turn on Ōtani's flank; Toda and Hiratsuka are killed; Ōtani kills himself (B7, B8).
const OT = at('w-otani'), TURN = mn('11:50'), TURN4 = mn('12:30');
for (const id of ['w-kob-hiraoka', 'w-kob-inaba', 'w-kob-main']) { pt(id, TURN - 1, at(id), fc(id), 'formed'); pt(id, TURN, at(id), fc(id), 'gone'); }
{
  const ax = bearing(at('w-kob-main'), OT);   // up toward Ōtani, about north
  const tgt = (s, k) => off(off(OT, ax + 180, k), ax + 90, s);   // k m short of Ōtani's line, s m to the right
  pt('e-kob-hiraoka', TURN, at('w-kob-hiraoka'), ax, 'moving', { note: 'Kobayakawa sends his left and right heads down Matsuoyama; 600 guns open on Ōtani' });
  pt('e-kob-inaba', TURN, at('w-kob-inaba'), ax, 'moving');
  for (const [id, s] of [['e-kob-hiraoka', -1], ['e-kob-inaba', 1]]) fight(id, [
    ['12:04', tgt(90 * s, 100), ax, s < 0 ? "Into Ōtani's 600, who are ready for them" : null],
    ['12:18', tgt(200 * s, 600), ax, s < 0 ? "Thrown back 5 chō; Okudaira Sadaharu, Ieyasu's man with Kobayakawa, is killed" : null, 1800],
    ['12:30', tgt(220 * s, 560), ax], ['12:42', tgt(250 * s, 150), ax], ['12:55', tgt(250 * s, -60), ax]], 'formed');
  pt('e-kob-main', TURN, at('w-kob-main'), ax, 'formed');
  pt('e-kob-main', '12:12', at('w-kob-main'), ax, 'moving', { note: 'Kobayakawa brings his main body down' });
  fight('e-kob-main', [['12:28', tgt(0, 160), ax], ['12:36', tgt(0, 420), ax, "Thrown back again: 370 killed and wounded against Ōtani's 180", 2700], ['12:46', tgt(0, 200), ax], ['12:58', tgt(-20, -20), ax]], 'formed');
  // Ōtani's men turn to meet them; Toda and Hiratsuka turn from the front to help.
  pt('w-otani', '11:50', OT, ax + 180, 'formed');
  fight('w-otani', [['12:02', off(OT, ax + 180, 30), ax + 180], ['12:18', off(OT, ax + 180, 450), ax + 180, "Ōtani's 600 throw Kobayakawa's van back 5 chō"], ['12:30', off(OT, ax + 180, 200), ax + 180], ['12:38', off(OT, ax + 180, 300), ax + 180, null, 400],
    ['12:50', off(OT, ax + 180, 60), ax + 180, 'Ōtani kills himself; Yuasa Gosuke hides his head', 150]], 'destroyed');
  for (const [id, s] of [['w-hiratsuka', 80], ['w-toda', 195]]) {
    pt(id, '11:58', at(id), fc(id), 'moving');
    fight(id, [['12:08', off(off(OT, ax + 180, 60), ax + 90, s), ax + 180], ['12:20', off(off(OT, ax + 180, 430), ax + 90, s), ax + 180, id === 'w-hiratsuka' ? 'Toda and Hiratsuka turn from the front against Kobayakawa' : null], ['12:34', off(off(OT, ax + 180, 260), ax + 90, s), ax + 180],
      ['12:44', off(off(OT, ax + 180, 230), ax + 90, s + 30), ax + 90, id === 'w-hiratsuka' ? 'Struck in the flank by the four; Hiratsuka and Toda are killed' : null, 120]], 'destroyed');
  }
  // The four from Hirano.
  for (const id of ['w-wakisaka', 'w-kutsuki', 'w-ogawa', 'w-akaza']) { pt(id, TURN4 - 1, at(id), fc(id), 'formed'); pt(id, TURN4, at(id), fc(id), 'gone'); }
  // From Hirano they come up behind Ōtani's front and onto Toda and Hiratsuka from the south.
  const F4 = { 'e-wakisaka': [L(136.4540, 35.3545), 340, L(136.4538, 35.3562), 345], 'e-kutsuki': [L(136.4522, 35.3552), 10, L(136.4522, 35.3572), 10],
    'e-ogawa': [L(136.4570, 35.3532), 320, L(136.4565, 35.3540), 320], 'e-akaza': [L(136.4505, 35.3545), 20, L(136.4505, 35.3560), 20] };
  for (const [id, [p1, f1, p2, f2]] of Object.entries(F4)) {
    const w = id.replace('e-', 'w-');
    pt(id, TURN4, at(w), fc(w), 'moving', { note: id === 'e-wakisaka' ? "On Tōdō's flag Wakisaka, Kutsuki, Ogawa and Akaza turn on Ōtani's flank" : null });
    fight(id, [['12:42', p1, f1], ['12:55', p2, f2]], 'formed');
  }
  // Ōtani's front is caught between: it breaks and flees towards Echizen (Yoshikatsu, Kinoshita).
  for (const [id, k] of [['w-otani-front', 0], ['w-kinoshita', 1]]) {
    const p = last(id)[1];
    pt(id, '12:50', p, 290, 'routed', { note: k ? null : 'Ōtani Yoshikatsu and Kinoshita Yoritsugu flee towards Echizen' });
    pt(id, '13:05', L(136.4490 - k * 0.0012, 35.3655 + k * 0.0006), 320, 'routed');
    pt(id, '13:20', L(136.4440 - k * 0.0012, 35.3720 + k * 0.0006), 320, 'routed');
    pt(id, '13:22', L(136.4440 - k * 0.0012, 35.3720 + k * 0.0006), 320, 'gone');
  }
}

// ======================= 13:00-13:40: the line breaks from south to north =======================
/** A unit routed from its last place along `way` ([minutes after t0, place]), then gone. */
function rout(id, t0, way, note = null, strength = null) {
  const p = last(id);
  pt(id, t0, p[1], p[2], 'routed', { note, strength });
  for (const [dt, q] of way) pt(id, t0 + dt, q, null, 'routed');
  pt(id, t0 + way.at(-1)[0] + 2, way.at(-1)[1], null, 'gone');
}
const T13 = mn('13:00'), T1330 = mn('13:30');
// Konishi breaks first, into the hills behind North Tenmanyama towards Ibuki.
rout('w-konishi-1', T13, [[10, L(136.4600, 35.3690)], [25, L(136.4540, 35.3765)]], 'Konishi breaks first');
rout('w-konishi-2', T13 + 3, [[10, L(136.4590, 35.3692)], [25, L(136.4525, 35.3762)]]);
// Then Ukita, with over 2,000 losses; Akashi stops Ukita from charging to his death, and they flee towards Ibuki.
rout('w-kawajiri', T13, [[12, L(136.4550, 35.3595)], [25, L(136.4490, 35.3605)]]);
rout('w-ukita-3', T13 + 4, [[12, L(136.4505, 35.3680)], [25, L(136.4450, 35.3730)]], null, 2400);
rout('w-ukita-1', T13 + 6, [[12, L(136.4560, 35.3615)], [26, L(136.4490, 35.3650)]], 'The Ukita break; Akashi turns Ukita back from a charge to his death', 1800);
rout('w-ukita-2', T13 + 10, [[12, L(136.4515, 35.3648)], [26, L(136.4470, 35.3700)]]);
rout('w-ukita-4', T13 + 10, [[12, L(136.4480, 35.3665)], [24, L(136.4420, 35.3710)]]);
// Ishida holds 7 or 8 rounds, then breaks; Gamō is killed with 130; Ishida flees north-west over Aikawayama towards Ibuki (B9).
rout('w-ishida', T1330 + 2, [[15, L(136.4550, 35.3790)], [30, L(136.4510, 35.3850)]], "Ishida's line breaks after seven or eight rounds; he flees towards Ibuki");
rout('w-ishida-right', T1330 + 2, [[15, L(136.4565, 35.3810)], [28, L(136.4530, 35.3870)]]);
rout('w-shima', T1330, [[12, L(136.4600, 35.3745)], [26, L(136.4560, 35.3830)]], null, 300);
{
  const G = last('w-gamo')[1];
  pt('w-gamo', T1330 + 5, off(G, 305, 40), 125, 'engaged', { note: 'Gamō Yorisato is killed with his son and 130 more' });
  pt('w-gamo', T1330 + 8, off(G, 305, 60), 125, 'destroyed', { strength: 200 });
}
// The Eastern units follow up onto the ground the West held, halt and gather heads, and bivouac there (B12). The places are a
// sketch, kept apart.
const FINAL = {
  // Ishida's ground, after the Shimazu have gone.
  'e-tanaka': ['13:45', '14:05', L(136.4600, 35.3700), 300], 'e-kato': ['13:45', '14:05', L(136.4585, 35.3732), 300], 'e-ikoma': ['13:45', '14:05', L(136.4618, 35.3745), 300],
  'e-hosokawa': ['13:45', '14:05', L(136.4637, 35.3716), 300], 'e-kanamori': ['13:45', '14:05', L(136.4650, 35.3748), 300], 'e-tsutsui': ['13:45', '14:05', L(136.4628, 35.3686), 300],
  'e-kuroda': ['13:40', '14:10', L(136.4560, 35.3800), 310], 'e-takenaka': ['13:40', '14:10', L(136.4566, 35.3816), 310],
  // Konishi's.
  'e-furuta': ['13:45', '14:10', L(136.4575, 35.3660), 290], 'e-oda-yuraku': ['13:45', '14:10', L(136.4600, 35.3660), 290], 'e-arima-noriyori': ['13:45', '14:10', L(136.4625, 35.3660), 290],
  'e-terasawa': ['13:45', '14:10', L(136.4580, 35.3640), 290], 'e-yoriai': ['13:45', '14:10', L(136.4605, 35.3640), 290], 'e-wakebe': ['13:45', '14:10', L(136.4632, 35.3640), 290],
  // Ukita's.
  'e-fukushima-1': ['13:20', '13:50', L(136.4580, 35.3620), 300], 'e-fukushima-2': ['13:20', '13:50', L(136.4555, 35.3640), 300], 'e-fukushima-3': ['13:20', '13:50', L(136.4598, 35.3600), 300],
  // Ōtani's, by the Fujikawa.
  'e-kob-main': ['13:05', '13:25', L(136.4500, 35.3585), 0], 'e-kob-hiraoka': ['13:05', '13:25', L(136.4470, 35.3602), 0], 'e-kob-inaba': ['13:05', '13:25', L(136.4478, 35.3632), 0],
  'e-wakisaka': ['13:05', '13:25', L(136.4545, 35.3590), 30], 'e-kutsuki': ['13:05', '13:25', L(136.4525, 35.3563), 30], 'e-ogawa': ['13:05', '13:25', L(136.4490, 35.3562), 30],
  'e-akaza': ['13:05', '13:25', L(136.4555, 35.3614), 30], 'e-todo': ['12:50', '13:20', L(136.4568, 35.3578), 280], 'e-kyogoku': ['12:50', '13:20', L(136.4582, 35.3556), 280],
};
for (const [id, [t1, t2, place, f]] of Object.entries(FINAL)) {
  const p = last(id), start = Math.max(mn(t1), mn(t2) - Math.max(4, Math.ceil(dist(p[1], place) / 50)));
  if (p[0] < start) pt(id, start, p[1], p[2], 'moving');
  hold(id, t2, ['e-kob-main', 'e-wakisaka', 'e-kutsuki'].includes(id) ? mn('15:55') : END, place, f);   // these three march for Sawayama at 16:00
}
// ======================= 13:40-14:45: the Shimazu break out =======================
// Left alone, the Shimazu charge south-east through the Eastern army, pass a little south of Ieyasu and leave by the Ise road and
// Makita; Toyohisa turns back and is killed (Utōzaka, by tradition); Chōjuin Moriatsu dies at Makita-Ueno calling himself
// Yoshihiro; Tadayoshi is wounded and Ii shot from his horse; at 14:30 Ieyasu stops the pursuit; about 80 cross the Makita river (B10).
const SHIMAZU_WAY = chain([at('w-yamada'), L(136.4640, 35.3640)], piece('ise', CROSS, L(136.4960, 35.3290)));
const T1340 = mn('13:40'), VS = 90,   // a running fight: Chōjuin is dead at Makita and the pursuit stopped by 14:30
  S_UTO = sAt(SHIMAZU_WAY, UTOZAKA) + 120, S_END = plen(SHIMAZU_WAY);
const tShimazu = (s, back) => T1340 + (s + back) / VS;    // when a unit `back` m behind the head is s m along
{
  for (const id of ['w-yamada', 'w-yoshihiro', 'w-toyohisa']) pt(id, '13:05', at(id), fc(id), 'engaged', { note: id === 'w-yoshihiro' ? 'The Shimazu threaten to cut down fugitives who run into their ranks' : null });
  for (const [id, back, str] of [['w-yamada', 0, 150], ['w-yoshihiro', 90, 200], ['w-toyohisa', 180, 100]]) {
    const end = id === 'w-toyohisa' ? S_UTO : S_END;
    pt(id, T1340, at(id), null, 'engaged', { fr: 30, d: 60, note: id === 'w-yoshihiro' ? 'The Shimazu charge south-east through the Eastern army, standards thrown away' : null, strength: str });
    let t1 = Math.ceil(T1340 + (back + 120) / VS);   // first onto the way, from where each stood
    while (dist(at(id), alongP(SHIMAZU_WAY, VS * (t1 - T1340) - back)) / (t1 - T1340) > VS) t1++;
    for (let t = t1; tShimazu(end, back) - t > 2; t += 4) pt(id, t, alongP(SHIMAZU_WAY, VS * (t - T1340) - back), null, 'engaged', { fr: 30, d: 60 });
    const tEnd = tShimazu(end, back);
    if (id === 'w-toyohisa') {
      pt(id, tEnd, alongP(SHIMAZU_WAY, end), 330, 'engaged', { fr: 50, d: 30, note: 'Toyohisa turns back with his men to hold the pursuit' });
      pt(id, tEnd + 4, alongP(SHIMAZU_WAY, end), 330, 'destroyed', { fr: 50, d: 30, strength: 15 });
    } else {
      pt(id, tEnd, alongP(SHIMAZU_WAY, end), null, 'moving', { fr: 30, d: 60, strength: id === 'w-yoshihiro' ? 80 : 20 });
      pt(id, tEnd + 2, alongP(SHIMAZU_WAY, end), null, 'gone', { fr: 30, d: 60 });
    }
  }
  // The pursuers: Honda, Ii (with 100 horse and more) and Tadayoshi, 260-470 m behind the head, as far as Makita.
  const sMakita = sAt(SHIMAZU_WAY, MAKITA);
  for (const [id, back, from, short] of [['e-honda', 260, '13:45', 0], ['e-ii-1', 520, '13:45', 260], ['e-tadayoshi', 800, '13:50', 540]]) {
    const t0 = mn(from), q0 = last(id), p = q0[1], sStop = sMakita - short;
    if (q0[0] < t0 - 1) pt(id, t0 - 1, p, q0[2], q0[5]);   // stands as it was until it sets off
    pt(id, t0, p, null, 'moving');
    let first = true;
    for (let t = t0 + 6; t <= mn('14:30'); t += 4) {
      const s = VS * (t - T1340) - back; if (s < 50) continue;
      if (first && dist(p, alongP(SHIMAZU_WAY, Math.min(s, sStop))) / (t - t0 - 4) > VS * 1.15) continue;   // 4 min to form column   // not before it can get there
      pt(id, t, alongP(SHIMAZU_WAY, Math.min(s, sStop)), null, 'engaged', { fr: 40, d: 80, note: first && id === 'e-honda' ? "Honda's horse is shot under him" : null });
      first = false; if (s >= sStop) break;
    }
    const q = last(id);
    hold(id, '14:32', '14:50', q[1], 180, { note: id === 'e-ii-1' ? 'Ieyasu stops the pursuit' : null, fr: FR(id), d: DP(id) });
  }
}

// ======================= The afternoon: heads, flight from Nangūsan, the march on Sawayama =======================
// The head inspection on the Fujikawa heights south-west of Tenmanyama; Ieyasu sleeps in Ōtani's camp (B12).
{
  pt('e-ieyasu-hq', '14:45', H2, 270, 'formed');
  pt('e-ieyasu-hq', '15:15', L(136.4520, 35.3620), 270, 'formed', { note: 'The head inspection on the Fujikawa heights' });
  pt('e-ieyasu-hq', END, L(136.4520, 35.3620), 270, 'formed');
  pt('e-ieyasu-van', '14:45', off(H2, 255, 300), 270, 'formed');
  hold('e-ieyasu-van', '15:15', END, L(136.4665, 35.3594), 270);
}
// The pursuers come back to the post station; Ii, wounded, goes on towards Imasu after Kobayakawa's column.
for (const [id, dest] of [['e-honda', L(136.4720, 35.3610)], ['e-tadayoshi', L(136.4705, 35.3628)]]) hold(id, '15:30', END, dest, 270);
// Kobayakawa, Wakisaka and Kutsuki set off for Sawayama; Ii follows towards Imasu.
{
  const west = piece('nakasendo', L(136.4520, 35.3583), RD.nakasendo[0]), Lw = plen(west);
  for (const [id, t0, v] of [['e-kob-main', mn('16:00'), 60], ['e-wakisaka', mn('16:12'), 60], ['e-kutsuki', mn('16:22'), 60], ['e-ii-1', mn('15:40'), 60]]) {
    const p = last(id);
    pt(id, t0, p[1], p[2], 'formed', { note: id === 'e-kob-main' ? 'Kobayakawa, Wakisaka and Kutsuki set off to take Sawayama' : id === 'e-ii-1' ? 'Ii, wounded, goes on towards Imasu' : null });
    const tj = t0 + Math.max(6, Math.round(dist(p[1], west[0]) / v));
    cpt(id, tj, west[0]);
    for (let t = tj + 5; t <= END; t += 5) cpt(id, t, alongP(west, Math.min(Lw, (t - tj) * v)));
  }
}
pt('w-kob-matsuno', END, at('w-kob-matsuno'), fc('w-kob-matsuno'), 'formed');
// From Nangūsan Natsuka and Chōsokabe fall back towards Ise, losing men to Yamaoka and Tokunaga; Ankokuji flees too;
// Ikeda and Asano follow up; Kikkawa and Mōri stand until night (B11).
{
  const away = (id, t0, way, note) => { pt(id, t0, at(id), fc(id), 'formed'); way.forEach(([dt, q], i) => pt(id, t0 + dt, q, null, 'moving', { note: i === 0 ? note : null })); pt(id, t0 + way.at(-1)[0] + 2, way.at(-1)[1], null, 'gone'); };
  away('w-natsuka', mn('15:00'), [[20, L(136.5420, 35.3350)], [45, L(136.5480, 35.3200)]], 'Natsuka falls back towards Ise');
  away('w-chosokabe', mn('15:10'), [[25, L(136.5430, 35.3250)], [50, L(136.5500, 35.3120)]], 'Chōsokabe falls back towards Ise');
  away('w-ankokuji', mn('15:20'), [[25, L(136.5340, 35.3480)], [55, L(136.5440, 35.3330)], [80, L(136.5500, 35.3190)]], 'Ankokuji flees');
  for (const [id, t0, dest] of [['e-asano', '15:30', L(136.5300, 35.3610)], ['e-ikeda', '15:40', L(136.5420, 35.3520)]]) {
    pt(id, t0, at(id), fc(id), 'formed', { note: id === 'e-ikeda' ? 'Ikeda and Asano follow up Natsuka and Chōsokabe' : null });
    hold(id, mn(t0) + 45, END, dest, 200);
  }
  for (const id of ['w-mori-1', 'w-mori-2', 'w-kikkawa']) pt(id, END, at(id), fc(id), 'formed', { note: id === 'w-kikkawa' ? 'The Mōri leave Nangūsan in the night, towards Ōmi' : null });
}

// ---- Units, in order, with their tracks sorted by time.
const PEOPLE = new Set(['ieyasu', 'ii-naomasa', 'matsudaira-tadayoshi', 'honda-tadakatsu', 'fukushima-masanori', 'kuroda-nagamasa', 'todo-takatora',
  'ishida-mitsunari', 'shima-sakon', 'gamo-yorisato', 'shimazu-yoshihiro', 'shimazu-toyohisa', 'konishi-yukinaga', 'ukita-hideie', 'akashi-teruzumi',
  'otani-yoshitsugu', 'hiratsuka-tamehiro', 'toda-katsushige', 'kobayakawa-hideaki', 'wakisaka-yasuharu', 'mori-hidemoto', 'kikkawa-hiroie',
  'ankokuji-ekei', 'natsuka-masaie', 'chosokabe-morichika']);
// The turned bodies: the Western track up to the turn, then the Eastern, going over at its first point.
const TURNED = new Map(['kob-hiraoka', 'kob-inaba', 'kob-main', 'wakisaka', 'kutsuki', 'ogawa', 'akaza'].map((k) => [`w-${k}`, k]));
for (const [w, k] of TURNED) {
  const e = TR.get(`e-${k}`).sort((a, b) => a[0] - b[0]), t0 = e[0][0];
  const before = TR.get(w).filter((p) => p[0] < t0);
  e[0] = [...e[0].slice(0, 6), e[0][6] ?? null, e[0][7] ?? null, 'east'];
  TR.set(w, [...before, ...e]);
}
for (const [id0, side, name0, short, type, echelon, men, cmd] of UNITS) {
  if (id0.startsWith('e-') && TURNED.has(`w-${id0.slice(2)}`)) continue;
  const id = TURNED.get(id0) ?? id0, name = TURNED.has(id0) ? `${name0}, who turned against the West` : name0;
  const tr = TR.get(id0).sort((a, b) => a[0] - b[0]), out = [];
  for (const p of tr) {
    if (out.length && out.at(-1)[0] === p[0]) { if (['gone', 'destroyed', 'routed'].includes(p[5]) || (p[6] && !out.at(-1)[6])) out[out.length - 1] = p; continue; }
    if (out.length && ['gone', 'destroyed'].includes(out.at(-1)[5])) break;
    out.push(p);
  }
  const z = out.at(-1);
  if (z[0] < END && !['gone', 'destroyed'].includes(z[5])) out.push([END, z[1], z[2], z[3], z[4], z[5] === 'engaged' ? 'formed' : z[5]]);
  U(id, side, name, short, type, echelon, men, PEOPLE.has(cmd) ? cmd : null, out.map(([t, ...r]) => [tm(t), ...r]));
}

// ======================= People (people.md) =======================
const OKAGAHANA = L(136.5320, 35.3440), MATSUO_FOOT = L(136.4610, 35.3500), YAMANAKA = L(136.4510, 35.3590), MAKITA_UENO = L(136.4905, 35.3415);
const tYoshihiroOut = Math.round(tShimazu(S_END, 90)), tToyohisa = Math.round(tShimazu(S_UTO, 180)) + 3;
P('ieyasu', 'Tokugawa Ieyasu', 'Commander of the Eastern army', 'east', [['05:45', 'e-ieyasu-hq']], [
  ev('05:45', 'arrives', 'Rode out from Okayama at first light "as the east grew pale", in only a cuirass, a black haori and a lacquered hat', 'e-ieyasu-hq'),
  ev('09:15', 'command', 'Told by Honda that the troops on Nangūsan will not come down, moves forward to the east end of the post station', 'e-ieyasu-hq'),
  ev('11:45', 'command', 'By the traditional story, has his gunmen fire on Matsuoyama to make Kobayakawa move (an Edo story, first told in the 1660s-80s)', 'e-ieyasu-hq'),
  ev('15:15', 'action', "Holds the head inspection on the Fujikawa heights; dresses Ii's wound himself; sleeps in Ōtani's camp", 'e-ieyasu-hq'),
]);
P('ii-naomasa', 'Ii Naomasa', 'Commander of the Ii, in red armour', 'east', [['05:30', 'e-ii-1'], ['07:48', 'e-ii-horse'], ['08:18', 'e-ii-1']], [
  ev('08:00', 'action', "With Tadayoshi and about 30 horsemen rides past Fukushima's van and fires the first shots on the Ukita (traditional)", 'e-ii-horse'),
  ev('14:25', 'wounded', 'Shot from his horse in the pursuit of the Shimazu (by Kashiwagi Gendō, in the Shimazu account)', 'e-ii-1'),
]);
P('matsudaira-tadayoshi', 'Matsudaira Tadayoshi', "Ieyasu's fourth son", 'east', [['05:30', 'e-tadayoshi'], ['07:48', 'e-ii-horse'], ['08:18', 'e-tadayoshi']], [
  ev('14:25', 'wounded', 'Wounded by Matsui Saburōbei in the pursuit of the Shimazu', 'e-tadayoshi'),
]);
P('honda-tadakatsu', 'Honda Tadakatsu', "Ieyasu's general, with a few hundred of his son's men", 'east', [['05:15', 'e-honda']], [
  ev('10:00', 'action', 'Comes into the centre from the Makita road against the Konishi and Ukita', 'e-honda'),
  ev('14:11', 'action', "His horse is shot under him in the pursuit of the Shimazu; his men take Toyohisa's head", 'e-honda'),
]);
P('fukushima-masanori', 'Fukushima Masanori', 'Leader of the Eastern van', 'east', [['04:00', 'e-fukushima-3']], [
  ev('08:05', 'command', 'His 800 gunmen open on the Ukita; his men take 208 heads (his head register of 9/17)', 'e-fukushima-3'),
]);
P('kuroda-nagamasa', 'Kuroda Nagamasa', 'Commander on the Eastern right; he had won over Kikkawa and Kobayakawa', 'east', [['04:00', 'e-kuroda']], [
  ev('07:45', 'command', "Sends his picked party round Iwateyama against Shima Sakon's flank", 'e-kuroda'),
  ev('13:55', 'action', 'Pursues Ishida north-west', 'e-kuroda'),
]);
P('todo-takatora', 'Tōdō Takatora', 'Commander against Ōtani; he had won over Wakisaka and the other three', 'east', [['04:00', 'e-todo']], [
  ev('12:30', 'command', 'Signals with his flag: Wakisaka, Kutsuki, Ogawa and Akaza turn', 'e-todo'),
]);
// Ishida rides ahead of his men to his allies: Okagahana (Natsuka, Ankokuji), the foot of Matsuoyama (Hiraoka), Yamanaka (Ōtani) (A5).
P('ishida-mitsunari', 'Ishida Mitsunari', 'Leader of the Western army', 'west', [['p21:35', 'w-ishida'], ['p21:55', OKAGAHANA], ['p22:05', OKAGAHANA],
  ['p23:00', MATSUO_FOOT], ['p23:12', MATSUO_FOOT], ['p23:40', YAMANAKA], ['00:20', YAMANAKA], ['00:50', 'w-ishida']], [
  ev('p22:05', 'action', 'Rides ahead alone to Natsuka and Ankokuji at Okagahana', OKAGAHANA),
  ev('p23:12', 'action', 'At the foot of Matsuoyama tells Hiraoka that Kobayakawa is to attack when he sees the signal fire', MATSUO_FOOT),
  ev('00:20', 'action', 'Confers with Ōtani at Yamanaka', YAMANAKA),
  ev('09:00', 'command', 'Lights the signal fires on Sasaoyama and Tenmanyama for Kobayakawa and the Mōri; no one answers', 'w-ishida'),
  ev('13:45', 'leaves', "Flees north-west into the hills towards Ibuki; caught by Tanaka's men on 27 October and beheaded at Kyoto on 6 November", 'w-ishida'),
]);
P('shima-sakon', 'Shima Sakon', "Ishida's chief retainer", 'west', [['00:30', 'w-shima']], [
  ev('08:25', 'wounded', "Shot by Suga Rokunosuke's gunmen from a knoll and carried off", 'w-shima'),
  ev('13:30', 'killed', 'Killed, by the letter of 9/17; how and where is disputed, and later legends have him escape', 'w-shima'),
]);
P('gamo-yorisato', 'Gamō Yorisato', "Ishida's officer at the front", 'west', [['00:30', 'w-gamo']], [
  ev('13:35', 'killed', "Killed with his son and 130 men as Ishida's line breaks", 'w-gamo'),
]);
P('shimazu-yoshihiro', 'Shimazu Yoshihiro', 'Commander of the Shimazu', 'west', [['03:45', 'w-yoshihiro']], [
  ev('11:00', 'action', "Turns away Ishida's envoy and then Ishida himself (\"today each fights for himself\", in the story)", 'w-yoshihiro'),
  ev('13:40', 'command', 'Left alone, cuts his way south-east through the Eastern army', 'w-yoshihiro'),
  ev(tm(tYoshihiroOut), 'leaves', 'Crosses the Makita river with about 80 men and goes south; he reached Satsuma by sea', 'w-yoshihiro'),
]);
P('shimazu-toyohisa', 'Shimazu Toyohisa', "Yoshihiro's nephew, at the Shimazu front", 'west', [['03:45', 'w-toyohisa']], [
  ev(tm(tToyohisa), 'killed', "Turns back to hold off the pursuit and is killed, at Utōzaka by tradition; Honda's men raise his head on a spear", 'w-toyohisa'),
]);
const tMU = Math.round(tShimazu(sAt(SHIMAZU_WAY, MAKITA_UENO), 90));   // Yoshihiro passes Makita-Ueno; Chōjuin stays behind
P('chojuin-moriatsu', 'Chōjuin Moriatsu', "Yoshihiro's senior retainer", 'west', [['03:45', 'w-yoshihiro'], [tm(tMU), 'w-yoshihiro'], [tm(tMU + 1), MAKITA_UENO]], [
  ev(tm(tMU + 2), 'killed', 'Killed at Makita-Ueno with 13 men (18 in another account), calling himself Hyōgo nyūdō (Yoshihiro) to draw off the pursuit; his grave is at Rinkōji', MAKITA_UENO),
]);
P('konishi-yukinaga', 'Konishi Yukinaga', 'Western general, a Christian', 'west', [['04:20', 'w-konishi-2']], [
  ev('13:27', 'leaves', 'Flees into the hills; caught on 25 October and beheaded at Kyoto with Ishida', 'w-konishi-2'),
]);
P('ukita-hideie', 'Ukita Hideie', 'Commander of the largest Western contingent', 'west', [['05:00', 'w-ukita-3']], [
  ev('13:35', 'leaves', 'Flees towards Ibuki; he later reached Satsuma and ended his life in exile on Hachijōjima', 'w-ukita-3'),
]);
P('akashi-teruzumi', 'Akashi Teruzumi', "Commander of Ukita's front, a Christian", 'west', [['05:10', 'w-ukita-1']], [
  ev('13:06', 'action', 'Stops Ukita from charging to his death and gets him away (traditional)', 'w-ukita-1'),
  ev('13:32', 'leaves', 'Escapes; the Jesuit letter has his friend Kuroda Nagamasa save him', 'w-ukita-1'),
]);
P('otani-yoshitsugu', 'Ōtani Yoshitsugu', 'Western general, ill and carried in a palanquin', 'west', [['p21:00', 'w-otani']], [
  ev('12:18', 'command', "His 600 throw Kobayakawa's attack back 5 chō", 'w-otani'),
  ev('12:50', 'killed', 'Kills himself; Yuasa Gosuke hides his head, which was never found', 'w-otani'),
]);
P('hiratsuka-tamehiro', 'Hiratsuka Tamehiro', 'Western commander at the Ōtani front', 'west', [['p21:00', 'w-hiratsuka']], [ev('12:44', 'killed', 'Killed when the four turn on his flank', 'w-hiratsuka')]);
P('toda-katsushige', 'Toda Katsushige', 'Western commander at the Ōtani front', 'west', [['p21:00', 'w-toda']], [ev('12:44', 'killed', "Killed, by Oda Nagataka's hand in one account", 'w-toda')]);
P('kobayakawa-hideaki', 'Kobayakawa Hideaki', 'Western general on Matsuoyama, already pledged to Ieyasu; turned at noon', 'east', [['p21:00', 'kob-main']], [
  ev('11:50', 'command', 'Orders his army down Matsuoyama against Ōtani', 'kob-main'),
  ev('16:00', 'action', "Has apologised to Ieyasu and asked to lead the attack on Ishida's castle of Sawayama; marches west (it fell on 24 October)", 'kob-main'),
]);
P('wakisaka-yasuharu', 'Wakisaka Yasuharu', 'Western general at Hirano, won over by Tōdō; turned at 12:30', 'east', [['p21:00', 'wakisaka']], [
  ev('12:30', 'command', "Turns on Ōtani's flank with Kutsuki, Ogawa and Akaza", 'wakisaka'),
]);
P('mori-hidemoto', 'Mōri Hidemoto', 'Commander of the Mōri army on Nangūsan', 'west', [['p21:00', 'w-mori-1']], [
  ev('09:05', 'action', 'Does not come down: Kikkawa, below him, will not move', 'w-mori-1'),
]);
P('kikkawa-hiroie', 'Kikkawa Hiroie', 'Mōri general; he had promised Ieyasu on the 14th not to fight', 'west', [['p21:00', 'w-kikkawa']], [
  ev('09:05', 'action', 'Keeps his pact: blocks the way down for the Mōri behind him', 'w-kikkawa'),
]);
P('ankokuji-ekei', 'Ankokuji Ekei', 'Monk and Mōri envoy, a Western leader', 'west', [['p21:00', 'w-ankokuji']], [
  ev(tm(mn('15:20') + 80), 'leaves', 'Flees; caught on 29 October and beheaded at Kyoto with Ishida and Konishi', 'w-ankokuji'),
]);
P('natsuka-masaie', 'Natsuka Masaie', 'One of the five Toyotomi commissioners', 'west', [['p21:00', 'w-natsuka']], [
  ev(tm(mn('15:00') + 45), 'leaves', 'Falls back towards Ise, losing 50 men to Yamaoka Kagetomo; he killed himself at Minakuchi', 'w-natsuka'),
]);
P('chosokabe-morichika', 'Chōsokabe Morichika', 'Lord of Tosa, at Kuriharayama', 'west', [['p21:00', 'w-chosokabe']], [
  ev(tm(mn('15:10') + 50), 'leaves', 'Falls back towards Ise, losing 80 men; he lost Tosa', 'w-chosokabe'),
]);

T.print({ wet: 'research/downloads' });
