// Sun and moon at Sekigahara, 20-22 October 1600 (Gregorian), for
// notes/time-of-day.md. Run: node research/sun.mjs
//
// Sun: the NOAA solar calculator's formulas (after Meeus, Astronomical
// Algorithms, ch. 25 low precision): apparent longitude, obliquity, right
// ascension and declination, the equation of time; refraction and the sun's
// radius taken together as -0.833 deg at sunrise and sunset.
// Moon: Meeus ch. 47 with the larger terms of tables 47.A and 47.B (about
// 0.01 deg in longitude), rising and setting when the geocentric altitude is
// 0.7275 x parallax - 0.5667 deg (Meeus ch. 15).
// Time: positions in TT = UT + dT, dT = 120 s for 1600 (Espenak-Meeus
// polynomial for 1600-1700: 120 - 0.9808 t - 0.01532 t^2 + t^3/7129, t = 0);
// the hour angle from Greenwich mean sidereal time at UT (Meeus 12.4).
// Clock: local mean time at 136.47 E is UT + 9 h 05 min 53 s; JST is UT + 9 h.
// Events are found by stepping one minute and interpolating the crossing.

const LAT = 35.367, LON = 136.47;          // Sekigahara, the valley floor
const LMT = LON / 15 * 60;                 // minutes ahead of UT (545.88)
const JST = 540;
const DT = (process.argv.length > 4 ? 69 : 120) / 86400; // dT in days (69 s for a modern check date)
const rad = Math.PI / 180, deg = 180 / Math.PI;
const sin = (x) => Math.sin(x * rad), cos = (x) => Math.cos(x * rad);
const norm = (x) => ((x % 360) + 360) % 360;

// Julian day of a Gregorian date at 0h UT (Meeus 7.1).
function jdGreg(y, m, d) {
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}
function jdJul(y, m, d) {
  if (m <= 2) { y -= 1; m += 12; }
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d - 1524.5;
}

function gmst(jd) { // degrees, jd in UT
  const T = (jd - 2451545) / 36525;
  return norm(280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T * T - T * T * T / 38710000);
}
function obliquity(T) {
  const om = 125.04 - 1934.136 * T;
  const e0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  return e0 + 0.00256 * cos(om);
}

function sun(jd) { // jd UT -> { ra, dec, eot (min), lambda }
  const T = (jd + DT - 2451545) / 36525;
  const L0 = norm(280.46646 + T * (36000.76983 + 0.0003032 * T));
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C = sin(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) + sin(2 * M) * (0.019993 - 0.000101 * T) + sin(3 * M) * 0.000289;
  const om = 125.04 - 1934.136 * T;
  const lambda = L0 + C - 0.00569 - 0.00478 * sin(om);
  const eps = obliquity(T);
  const dec = Math.asin(sin(eps) * sin(lambda)) * deg;
  const ra = norm(Math.atan2(cos(eps) * sin(lambda), cos(lambda)) * deg);
  const y = Math.tan(eps / 2 * rad) ** 2;
  const eot = 4 * deg * (y * sin(2 * L0) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L0) - 0.5 * y * y * sin(4 * L0) - 1.25 * e * e * sin(2 * M));
  return { ra, dec, eot, lambda: norm(lambda) };
}

// Meeus table 47.A: D, M, M', F, sum-l (1e-6 deg), sum-r (1e-3 km).
const TA = [
  [0, 0, 1, 0, 6288774, -20905355], [2, 0, -1, 0, 1274027, -3699111], [2, 0, 0, 0, 658314, -2955968],
  [0, 0, 2, 0, 213618, -569925], [0, 1, 0, 0, -185116, 48888], [0, 0, 0, 2, -114332, -3149],
  [2, 0, -2, 0, 58793, 246158], [2, -1, -1, 0, 57066, -152138], [2, 0, 1, 0, 53322, -170733],
  [2, -1, 0, 0, 45758, -204586], [0, 1, -1, 0, -40923, -129620], [1, 0, 0, 0, -34720, 108743],
  [0, 1, 1, 0, -30383, 104755], [2, 0, 0, -2, 15327, 10321], [0, 0, 1, 2, -12528, 0],
  [0, 0, 1, -2, 10980, 79661], [4, 0, -1, 0, 10675, -34782], [0, 0, 3, 0, 10034, -23210],
  [4, 0, -2, 0, 8548, -21636], [2, 1, -1, 0, -7888, 24208], [2, 1, 0, 0, -6766, 30824],
  [1, 0, -1, 0, -5163, -8379], [1, 1, 0, 0, 4987, -16675], [2, -1, 1, 0, 4036, -12831],
  [2, 0, 2, 0, 3994, -10445], [4, 0, 0, 0, 3861, -11650], [2, 0, -3, 0, 3665, 14403],
  [0, 1, -2, 0, -2689, -7003], [2, 0, -1, 2, -2602, 0], [2, -1, -2, 0, 2390, 10056],
  [1, 0, 1, 0, -2348, 6322], [2, -2, 0, 0, 2236, -9884],
];
// Meeus table 47.B: D, M, M', F, sum-b (1e-6 deg).
const TB = [
  [0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237],
  [2, 0, -1, 1, 55413], [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198],
  [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822], [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324],
  [2, 0, 1, 1, 4200], [2, 1, 0, -1, -3359], [2, -1, -1, 1, 2463], [2, -1, 0, 1, 2211],
  [2, -1, -1, -1, 2065], [0, 1, -1, -1, -1870], [4, 0, -1, -1, 1828], [0, 1, 0, 1, -1794],
  [0, 0, 0, 3, -1749], [0, 1, -1, 1, -1565], [1, 0, 0, 1, -1491], [0, 1, 1, 1, -1475],
  [0, 1, 1, -1, -1410], [0, 1, 0, -1, -1344], [1, 0, 0, -1, -1335], [0, 0, 3, 1, 1107],
  [4, 0, 0, -1, 1021], [4, 0, -1, 1, 833],
];

function moon(jd) { // jd UT -> { ra, dec, par, lambda, illum }
  const T = (jd + DT - 2451545) / 36525;
  const Lp = norm(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T ** 3 / 538841 - T ** 4 / 65194000);
  const D = norm(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T ** 3 / 545868 - T ** 4 / 113065000);
  const M = norm(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + T ** 3 / 24490000);
  const Mp = norm(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + T ** 3 / 69699 - T ** 4 / 14712000);
  const F = norm(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T - T ** 3 / 3526000 + T ** 4 / 863310000);
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const A1 = 119.75 + 131.849 * T, A2 = 53.09 + 479264.290 * T, A3 = 313.45 + 481266.484 * T;
  let sl = 0, sr = 0, sb = 0;
  for (const [d, m, mp, f, l, r] of TA) {
    const a = d * D + m * M + mp * Mp + f * F, k = Math.abs(m) === 1 ? E : Math.abs(m) === 2 ? E * E : 1;
    sl += k * l * sin(a); sr += k * r * cos(a);
  }
  for (const [d, m, mp, f, b] of TB) {
    const a = d * D + m * M + mp * Mp + f * F, k = Math.abs(m) === 1 ? E : Math.abs(m) === 2 ? E * E : 1;
    sb += k * b * sin(a);
  }
  sl += 3958 * sin(A1) + 1962 * sin(Lp - F) + 318 * sin(A2);
  sb += -2235 * sin(Lp) + 382 * sin(A3) + 175 * sin(A1 - F) + 175 * sin(A1 + F) + 127 * sin(Lp - Mp) - 115 * sin(Lp + Mp);
  const om = 125.04452 - 1934.136261 * T;
  const lambda = norm(Lp + sl / 1e6 - 0.004778 * sin(om)); // with nutation in longitude (main term)
  const beta = sb / 1e6;
  const dist = 385000.56 + sr / 1000;
  const par = Math.asin(6378.14 / dist) * deg;
  const eps = obliquity(T);
  const ra = norm(Math.atan2(sin(lambda) * cos(eps) - Math.tan(beta * rad) * sin(eps), cos(lambda)) * deg);
  const dec = Math.asin(sin(beta) * cos(eps) + cos(beta) * sin(eps) * sin(lambda)) * deg;
  const s = sun(jd);
  const elong = Math.acos(cos(beta) * cos(lambda - s.lambda)) * deg;
  const illum = (1 - cos(elong)) / 2; // phase angle ~ 180 - elongation
  return { ra, dec, par, lambda, illum, elong: norm(lambda - s.lambda) };
}

function altaz(ra, dec, jd) {
  const H = norm(gmst(jd) + LON - ra);
  const alt = Math.asin(sin(LAT) * sin(dec) + cos(LAT) * cos(dec) * cos(H)) * deg;
  const az = norm(Math.atan2(sin(H), cos(H) * sin(LAT) - Math.tan(dec * rad) * cos(LAT)) * deg + 180);
  return { alt, az };
}
const sunAlt = (jd) => { const s = sun(jd); return altaz(s.ra, s.dec, jd); };
const moonAlt = (jd) => { const m = moon(jd); const a = altaz(m.ra, m.dec, jd); return { ...a, h0: 0.7275 * m.par - 0.5667 }; };

const fmt = (jd, off) => { // clock time for a UT jd, off minutes ahead of UT
  let mins = ((jd + 0.5) % 1) * 1440 + off;
  const day = '';
  mins = ((mins % 1440) + 1440) % 1440;
  const h = Math.floor(mins / 60), m = Math.round(mins - h * 60);
  return `${String(m === 60 ? h + 1 : h).padStart(2, '0')}:${String(m === 60 ? 0 : m).padStart(2, '0')}${day}`;
};

// Crossings of f(jd) - h through a window [a, b] (UT jd), one-minute steps.
function crossings(f, a, b) {
  const out = [];
  let prev = f(a), pj = a;
  for (let j = a + 1 / 1440; j <= b; j += 1 / 1440) {
    const cur = f(j);
    if ((prev < 0) !== (cur < 0)) out.push({ jd: pj + (j - pj) * prev / (prev - cur), up: cur > prev });
    prev = cur; pj = j;
  }
  return out;
}

const lines = [];
const out = (s) => lines.push(s);
// Local days: the LMT day of the Gregorian date runs from (0h LMT) = date 0h UT - LMT.
// node research/sun.mjs 2025 10 21 prints that (modern) date instead, to
// check the formulas against a published almanac.
const DAYS = process.argv.length > 4 ? [process.argv.slice(2, 5).map(Number)] : [[1600, 10, 20], [1600, 10, 21], [1600, 10, 22]];
for (const [y, m, d] of DAYS) {
  const jd0 = jdGreg(y, m, d) - LMT / 1440; // 00:00 LMT
  out(`\n== ${y}-${m}-${d} (Gregorian; Julian ${(() => { const j = jdGreg(y, m, d) - jdJul(y, 1, 1); return `${y}-day ${j + 1}`; })()})`);
  const row = (name, h) => {
    const c = crossings((j) => sunAlt(j).alt - h, jd0, jd0 + 1);
    const up = c.find((x) => x.up), dn = c.find((x) => !x.up);
    out(`${name.padEnd(28)} morning ${up ? fmt(up.jd, LMT) + ' LMT / ' + fmt(up.jd, JST) + ' JST, az ' + sunAlt(up.jd).az.toFixed(0) : '-'}   evening ${dn ? fmt(dn.jd, LMT) + ' LMT / ' + fmt(dn.jd, JST) + ' JST, az ' + sunAlt(dn.jd).az.toFixed(0) : '-'}`);
    return { up, dn };
  };
  row('astronomical (-18)', -18);
  row('nautical (-12)', -12);
  const ake = row('ake-mutsu rule (-7 21 40)', -(7 + 21 / 60 + 40 / 3600));
  row('civil (-6)', -6);
  const rs = row('sunrise/sunset (-0.833)', -0.833);
  // Solar noon: maximum altitude.
  let best = jd0, ba = -90;
  for (let j = jd0 + 0.4; j < jd0 + 0.6; j += 1 / 14400) { const a = sunAlt(j).alt; if (a > ba) { ba = a; best = j; } }
  const s = sun(best);
  out(`solar noon ${fmt(best, LMT)} LMT / ${fmt(best, JST)} JST, altitude ${ba.toFixed(1)}; equation of time ${s.eot.toFixed(1)} min; declination ${s.dec.toFixed(2)}`);
  const dayLen = (rs.dn.jd - rs.up.jd) * 1440, akeLen = (ake.dn.jd - ake.up.jd) * 1440;
  out(`daylight (sunrise-sunset) ${Math.floor(dayLen / 60)} h ${Math.round(dayLen % 60)} min; ake-mutsu to kure-mutsu ${Math.floor(akeLen / 60)} h ${Math.round(akeLen % 60)} min`);
  if (d === 21 && y === 1600) {
    out(`\nTemporal hours, day = ake-mutsu (-7 21 40) to kure-mutsu: day hour ${(akeLen / 6).toFixed(1)} min, night hour ${((1440 - akeLen) / 6).toFixed(1)} min`);
    const names = ['mutsu (U / hare)', 'itsutsu (Tatsu / dragon)', 'yotsu (Mi / snake)', 'kokonotsu (Uma / horse)', 'yatsu (Hitsuji / sheep)', 'nanatsu (Saru / monkey)', 'kure-mutsu (Tori)'];
    for (let i = 0; i <= 6; i++) out(`  bell ${names[i].padEnd(26)} ${fmt(ake.up.jd + i * akeLen / 6 / 1440, LMT)} LMT`);
    const rsLen = dayLen;
    out(`Temporal hours, day = sunrise to sunset: day hour ${(rsLen / 6).toFixed(1)} min`);
    for (let i = 0; i <= 6; i++) out(`  bell ${names[i].padEnd(26)} ${fmt(rs.up.jd + i * rsLen / 6 / 1440, LMT)} LMT`);
    // Night before: kure-mutsu of the 20th to ake-mutsu of the 21st.
    const prevDn = crossings((j) => sunAlt(j).alt + (7 + 21 / 60 + 40 / 3600), jd0 - 1, jd0).find((x) => !x.up);
    const nightLen = (ake.up.jd - prevDn.jd) * 1440;
    out(`Night of 20/21: kure-mutsu ${fmt(prevDn.jd, LMT)} LMT (20th) to ake-mutsu ${fmt(ake.up.jd, LMT)}; night hour ${(nightLen / 6).toFixed(1)} min`);
    const nn = ['kure-mutsu (Tori)', 'itsutsu (Inu / dog)', 'yotsu (I / boar)', 'kokonotsu (Ne / rat)', 'yatsu (Ushi / ox)', 'nanatsu (Tora / tiger)', 'ake-mutsu (U)'];
    for (let i = 0; i <= 6; i++) out(`  bell ${nn[i].padEnd(26)} ${fmt(prevDn.jd + i * nightLen / 6 / 1440, LMT)} LMT`);
    // Fixed hours by the sundial (apparent solar time), for comparison.
    out(`Fixed (equal) hours by apparent solar time: LMT = apparent - ${s.eot.toFixed(1)} min`);
    const hh = [['Tora', 3], ['U', 5], ['Tatsu', 7], ['Mi', 9], ['Uma', 11], ['Hitsuji', 13], ['Saru', 15], ['Tori', 17]];
    for (const [n, h] of hh) {
      const a = (h * 60 - s.eot), b = a + 120;
      const f = (x) => `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(Math.round(x % 60)).padStart(2, '0')}`;
      out(`  ${n.padEnd(8)} ${f(a)}-${f(b)} LMT (centre ${f(a + 60)})`);
    }
    out('\nSun altitude / azimuth (LMT):');
    for (let mins = 6 * 60; mins <= 18 * 60; mins += 30) {
      const j = jd0 + mins / 1440, a = sunAlt(j);
      out(`  ${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}  alt ${a.alt.toFixed(1).padStart(5)}  az ${a.az.toFixed(0)}`);
    }
  }
  // Moon.
  const mc = crossings((j) => { const a = moonAlt(j); return a.alt - a.h0; }, jd0, jd0 + 1);
  for (const c of mc) {
    const mm = moon(c.jd), a = moonAlt(c.jd);
    out(`moon ${c.up ? 'rises' : 'sets '} ${fmt(c.jd, LMT)} LMT / ${fmt(c.jd, JST)} JST, az ${a.az.toFixed(0)}, ${(mm.illum * 100).toFixed(0)} % lit`);
  }
}

// Moon through the night of 20/21 October (LMT).
out('\nMoon through the night of 20/21 October (LMT):');
const n0 = jdGreg(1600, 10, 20) - LMT / 1440;
for (let mins = 17 * 60; mins <= 31 * 60; mins += 60) {
  const j = n0 + mins / 1440, a = moonAlt(j), mm = moon(j);
  out(`  ${String(Math.floor(mins / 60) % 24).padStart(2, '0')}:00  alt ${a.alt.toFixed(0).padStart(3)}  az ${a.az.toFixed(0).padStart(3)}  ${(mm.illum * 100).toFixed(0)} % lit`);
}

// New and full moons, September-November 1600: elongation 0 and 180.
out('\nNew and full moons (UT, and JST date), 1600:');
const s0 = jdGreg(1600, 9, 1);
const el = crossings((j) => { const e = moon(j).elong; return e > 180 ? e - 360 : e; }, s0, s0 + 100)
  .filter((c) => c.up);
const fu = crossings((j) => moon(j).elong - 180, s0, s0 + 100).filter((c) => c.up);
const gdate = (jd) => { // Gregorian calendar date of a jd (Meeus 7)
  const Z = Math.floor(jd + 0.5), F = jd + 0.5 - Z, a = Math.floor((Z - 1867216.25) / 36524.25);
  const A = Z + 1 + a - Math.floor(a / 4), B = A + 1524, C = Math.floor((B - 122.1) / 365.25);
  const D = Math.floor(365.25 * C), E = Math.floor((B - D) / 30.6001);
  const day = B - D - Math.floor(30.6001 * E) + F, mo = E < 14 ? E - 1 : E - 13, yr = mo > 2 ? C - 4716 : C - 4715;
  return `${yr}-${String(mo).padStart(2, '0')}-${String(Math.floor(day)).padStart(2, '0')}`;
};
for (const c of el) out(`  new moon  ${gdate(c.jd)} ${fmt(c.jd, 0)} UT  (${gdate(c.jd + JST / 1440)} JST ${fmt(c.jd, JST)})`);
for (const c of fu) out(`  full moon ${gdate(c.jd)} ${fmt(c.jd, 0)} UT  (${gdate(c.jd + JST / 1440)} JST ${fmt(c.jd, JST)})`);
out(`\nCheck: JD of 1600-10-21 Gregorian 0h UT = ${jdGreg(1600, 10, 21)}; Julian date with the same JD: 1600-10-${21 - (jdJul(1600, 10, 21) - jdGreg(1600, 10, 21))}`);
console.log(lines.join('\n'));
