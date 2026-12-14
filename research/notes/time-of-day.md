# Sekigahara: the date, the hour, the light, the durations

Marks as in `chronology.md`: **[contemporary: …]**, **[Edo: …]**, **[Meiji:
日本戦史 関原役]**, **[modern: …]**, **[inferred]**. **[computed]** marks the
sun and moon times in §2, worked out for this note with
`research/sun.mjs` (method there). Step labels (A5, B10 …) are those of
`chronology.md`. Times are **local mean time (LMT)** at Sekigahara
(35.367° N, 136.47° E) unless marked: LMT = UT + 9 h 05 min 53 s, so
**JST = LMT − 6 min**.

## 1. The date

- The battle was fought on **慶長5年9月15日** (Keichō 5, 9th month, 15th day)
  **[contemporary: Ieyasu to Date "今十五日", Ishikawa/Hikosaka "十五日巳之刻"]**.
- Japan then used the 宣明暦 (Senmyō calendar), in force from 862 to the end
  of 1684; by the early Edo period its solar terms ran about two days early,
  but its months still began on the day of the new moon **[modern:
  `wpja-senmyoreki.txt` lines 13–14, 33]**.
- **Conversion: 9/15 = 21 October 1600 (Gregorian) = 11 October 1600
  (Julian)**; 9/14 = 20 October.
  - Stated by Kawai: "慶長5年9月15日（新暦1600年10月21日）" **[modern:
    `chron-kawai-nippon-1084.txt`]**; by the Japanese Wikipedia, "9月14日（1600年10月20日）"
    and "9月15日（1600年10月21日）" **[modern: `wpja-kuisegawa.txt` line 1,
    `wpja-gamo.txt` line 1]**; and by World at War (the step and its note,
    `1600-sekigahara-campaign.yaml` line 22).
  - Checked **[computed]**: new moon on **7 October 1600 at 04:52 UT (13:52
    JST)**, well inside the Japanese day, so 9th month day 1 = 7 October and
    day 15 = 21 October; full moon 22 October 05:22 UT (14:22 JST), i.e. the
    15th–16th of the lunar month, as it should be. JD of 1600-10-21
    (Gregorian) 0h UT = 2305741.5, which is 11 October in the Julian
    calendar.
- **For the map: `1600-10-21`** (Gregorian, as World at War uses; Catholic
  Europe and the Jesuit letters already used it).

## 2. Sun and moon at Sekigahara, 20–22 October 1600

**Method [computed].** `research/sun.mjs` (Node, no dependencies):

- Sun: NOAA's solar formulas (Meeus, *Astronomical Algorithms*, ch. 25):
  mean longitude, equation of centre, apparent longitude, obliquity,
  equation of time; rise and set at −0.833° (refraction and the solar
  radius), civil / nautical / astronomical twilight at −6° / −12° / −18°,
  and the Edo 明け六つ rule at −7°21′40″ (§3).
- Moon: Meeus ch. 47 with the main terms of tables 47.A and 47.B (about
  0.1–0.3° accuracy, so moon times ±2–3 min), rising at 0.7275 × parallax −
  0.5667°; new and full moons found by the Sun–Moon elongation.
- ΔT = 120 s (Espenak–Meeus order of size for 1600); sidereal time from
  Meeus 12.4. One-minute steps, interpolated.
- Run `node research/sun.mjs` for 1600; `node research/sun.mjs Y M D` for
  another date (a modern date uses ΔT = 69 s).

**Check.** Run for Nagoya (35.18° N, 136.91° E) on 21 October 2025 and
compared with timeanddate.com: sunrise 06:03 / 06:03 JST, sunset 17:10 /
17:10, solar noon 11:37 at 44.1° / 11:37 at 44.1°, civil twilight
05:37–17:35 / 05:38–17:36, nautical 05:08–18:05 / 05:08–18:05,
astronomical 04:38–18:34 / 04:39–18:35 (theirs / mine); it also found the
new moon of 21 October 2025. Agreement within one minute. The template's
`site/sky.js` uses the same NOAA formulas, so it is not an independent
check; timeanddate is. For 1600 the sun times are good to about a minute
(ΔT matters only to the moon).

| Gregorian date | Astro. dawn | Naut. dawn | 明け六つ (−7°21′40″) | Civil dawn | Sunrise (az.) | Solar noon (alt.) | Sunset (az.) | Civil dusk | 暮れ六つ | Naut. dusk | Astro. dusk | Daylight |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Fri 20 Oct (9/14) | 04:46 | 05:15 | 05:38 | 05:45 | 06:11 (102°) | 11:45 (44.2°) | 17:19 (258°) | 17:45 | 17:51 | 18:14 | 18:44 | 11 h 08 min |
| **Sat 21 Oct (9/15)** | **04:47** | **05:16** | **05:39** | **05:46** | **06:12 (103°)** | **11:45 (43.9°)** | **17:18 (257°)** | **17:44** | **17:50** | **18:13** | **18:43** | **11 h 06 min** |
| Sun 22 Oct (9/16) | 04:47 | 05:17 | 05:40 | 05:47 | 06:12 (103°) | 11:45 (43.5°) | 17:17 (257°) | 17:42 | 17:49 | 18:12 | 18:42 | 11 h 04 min |

All LMT; JST is 6 minutes earlier (21 October: sunrise 06:06 JST, sunset
17:12 JST). **Equation of time +15.2 min**: a sundial, and any hour reckoned
from the sun, ran 15 minutes ahead of LMT (sundial noon = 11:45 LMT).
Declination −10.8°.

Sun's altitude and azimuth on 21 October (LMT):

| Time | 06:30 | 07:00 | 08:00 | 09:00 | 10:00 | 11:00 | 12:00 | 13:00 | 14:00 | 15:00 | 16:00 | 17:00 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Altitude | 2.8° | 8.7° | 19.7° | 29.7° | 37.6° | 42.7° | 43.7° | 40.5° | 33.9° | 24.8° | 14.2° | 2.7° |
| Azimuth | 105° | 110° | 120° | 132° | 147° | 165° | 185° | 205° | 221° | 234° | 245° | 255° |

**The moon [computed]:**

- Full on 22 October at 05:22 UT; on the night of the march it was **94–96 %
  lit**, two days before full.
- Night of 20/21 October: rose 15:44 on the 20th (azimuth 85°); at 17:00 15°
  up in the east, 20:00 49° (south-east), **22:00 60° due south**, 00:00
  52°, 02:00 32°, 04:00 9° in the west; **set 04:43** on the 21st (azimuth
  279°), an hour before 明け六つ.
- Night of 21/22: rose 16:18 on the 21st (azimuth 77°), 98 % lit, before
  sunset; up all night.
- **Did it light the march?** Above the clouds, yes: a nearly full moon stood
  high the whole time the West was on the road (19:45–dawn). But every
  account has heavy rain that night **[contemporary: Ishikawa/Hikosaka do not
  say; Edo memoir: Fuwa "雨が篠を突くがごとく"; Meiji: NS image 0110]**, and
  the Meiji text has the columns steering only by Chōsokabe's watch-fires
  on Kurihara-yama. Under thick rain cloud a full moon gives at most a dim,
  even grey; enough to see the road at one's feet, not to see across the
  valley **[inferred]**. The Shimazu account compares the afternoon storm's
  darkness to "朧月夜" (a hazy moonlit night) **[Edo: tale 105, image 0105]**.
  The moon had set (04:43) before dawn, so the last hour of the march and
  the meeting in the fog (A7) were in dark and then twilight.

**What the light means for the field.** The Western army faced roughly
east and south-east; the sun rose at 103° (east-south-east) and stood at
110–132° between 07:00 and 09:00, i.e. **in the Western army's faces and at
the Eastern army's backs** in the morning. No source mentions it: the fog and
cloud hid it. By noon it stood due south (44°), over Matsuo and Nangū; in
the afternoon it moved behind the West (221° at 14:00, 245° at 16:00). It
set at 17:18 behind the hills of Yamanaka and the Imasu gap, so the valley
floor fell into shade some minutes earlier **[inferred: hills to the west]**.

## 3. The Japanese hours

**The two systems in use in 1600.**

- **Fixed (equal) hours, 定時法**: the day of 12 刻 of 2 hours, named by the
  twelve branches, 子 centred on midnight and 午 on noon; used in calendars
  and astronomy throughout **[modern: `wpja-jikoku.txt` line 90]**. By the
  sun, 午 runs 11:00–13:00 apparent time = **10:45–12:45 LMT**.
- **Temporal (unequal) hours, 不定時法**: from the Muromachi period on, day
  (dawn to dusk) and night were each divided into six 刻; the bell count ran
  九つ at noon and midnight, then 八つ, 七つ, 六つ (明け六つ at dawn, 暮れ六つ at
  dusk), 五つ, 四つ **[modern: `wpja-jikoku.txt` lines 90, 96–98]**. In everyday
  Edo usage each bell begins its 刻 (明け六つ begins 卯, 五つ begins 辰 …).
- A 刻 was split into thirds, **上刻・中刻・下刻**, or its middle was called
  正刻 **[modern: `wpja-jikoku.txt` line 102]**; 半刻 is half a 刻.

**The definition of 明け六つ.**

- The wadokei article: the boundary of day and night was not sunrise and
  sunset but the twilight when the sky pales (薄明) and when faces can no
  longer be told (誰そ彼), "generally about 30 minutes before sunrise and 30
  minutes after sunset"; clocks changed their hour length every 15 days
  **[modern: `wpja-wadokei.txt` line 5]**.
- The 寛政暦 (1798) fixed it as the moment the sun's centre is 7°21′40″ below
  the horizon (2.5 of the hundred 刻 of the Chinese day, 36 min, before
  sunrise at the equinox) **[modern: general knowledge, not found in my
  downloads]**. That is a late rule; in 1600 the boundary was the
  practical "first light", which this rule describes well.
- **On 21 October 1600: 明け六つ 05:39 LMT, 暮れ六つ 17:50** (33 and 32 minutes
  from sunrise and sunset, matching the wadokei article's "about 30
  minutes"). Day 12 h 11 min, so **one day 刻 = 121.9 min**; the night of
  20/21 (暮れ六つ 17:51 on the 20th to 05:39) gives **one night 刻 = 117.9
  min**. If the day were reckoned sunrise to sunset instead, one 刻 would
  be 111.0 min.

**Bells on 21 October 1600 (LMT) [computed]:**

| Bell | Night of 20/21 | | Bell | Day of 21 Oct |
|---|---|---|---|---|
| 暮れ六つ (酉) | 17:51 (20th) | | 明け六つ (卯) | 05:39 |
| 五つ (戌) | 19:49 | | 五つ (辰) | 07:41 |
| 四つ (亥) | 21:47 | | 四つ (巳) | 09:43 |
| 九つ (子) | 23:45 | | 九つ (午) | 11:45 |
| 八つ (丑) | 01:43 | | 八つ (未) | 13:47 |
| 七つ (寅) | 03:41 | | 七つ (申) | 15:48 |
| 明け六つ (卯) | 05:39 | | 暮れ六つ (酉) | 17:50 |

**卯 to 申 on 21 October 1600, both systems (LMT) [computed]:**

| 刻 (bell) | Temporal 上刻 | Temporal 中刻 | Temporal 下刻 | Fixed 上刻 | Fixed 中刻 | Fixed 下刻 | Fixed 正刻 (centre) |
|---|---|---|---|---|---|---|---|
| 卯 (明け六つ) | 05:39–06:20 | 06:20–07:00 | 07:00–07:41 | 04:45–05:25 | 05:25–06:05 | 06:05–06:45 | 05:45 |
| 辰 (五つ) | 07:41–08:22 | 08:22–09:02 | 09:02–09:43 | 06:45–07:25 | 07:25–08:05 | 08:05–08:45 | 07:45 |
| 巳 (四つ) | 09:43–10:24 | 10:24–11:04 | 11:04–11:45 | 08:45–09:25 | 09:25–10:05 | 10:05–10:45 | 09:45 |
| 午 (九つ) | 11:45–12:26 | 12:26–13:06 | 13:06–13:47 | 10:45–11:25 | 11:25–12:05 | 12:05–12:45 | 11:45 |
| 未 (八つ) | 13:47–14:27 | 14:27–15:08 | 15:08–15:48 | 12:45–13:25 | 13:25–14:05 | 14:05–14:45 | 13:45 |
| 申 (七つ) | 15:48–16:29 | 16:29–17:10 | 17:10–17:50 | 14:45–15:25 | 15:25–16:05 | 16:05–16:45 | 15:45 |

The two systems differ by about an hour in the afternoon (temporal 刻
begin at their bell; fixed 刻 are centred on the even hour of apparent
time). Which one a writer of 1600–1700 meant is rarely clear. Modern writers
(the Meiji text, the Japanese Wikipedia, Kasaya) read 辰 as "about 8 a.m.",
巳 as "about 10", 午 as "about noon": the centre of the fixed hour by the
clock. **The Meiji text's clock hours are therefore conversions of the Edo
刻, not separate evidence** (its "午前八時頃" for the first shots is the 辰の刻
of 関原始末記 and 黒田家譜) **[inferred: same hours, same order, and the Meiji
text cites no clock]**.

**Every time phrase in the sources, converted (21 October unless marked).**

| Phrase | Source | Event | LMT |
|---|---|---|---|
| 正午 (14th) | NS image 0105 [Meiji] | Ieyasu at Akasaka | about 12:00 (20 Oct) |
| "three hours later" | Murdoch p. 413 [modern] | Kuise fight | about 15:00 (20 Oct) |
| 午後五時; 午後六時 | NS image 0109 [Meiji] | spies report; plan leaked | 17:00; 18:00 (20 Oct) |
| 十四日之夜五ツ時分 | Ishikawa/Hikosaka 9/17 [contemporary] | West burns Ōgaki's outer enceinte and leaves | temporal 19:49; fixed 戌 18:45–20:45 (centre 19:45); **about 19:45 (20 Oct)** |
| 午後七時 | NS image 0110 [Meiji] | West leaves Ōgaki | 19:00 (20 Oct) |
| 夜半 | NS image 0111 [Meiji] | Nishio's report reaches Ieyasu | about 23:45 (temporal 九つ) |
| 夜半頃、急に雨 | Fuwa memoir [Edo] | rain begins, heavy | about midnight |
| 午前一時 | NS image 0112 [Meiji] | Ishida at Sekigahara | 01:00 |
| 午前二時頃 | NS image 0114 [Meiji]; Kawai [modern] | Ieyasu gets the news | about 02:00 |
| 午前三時 | NS image 0114 [Meiji]; Murdoch | East marches | 03:00 |
| 午前四時 | NS image 0112 [Meiji] | Shimazu at Koike | 04:00 |
| 未明 | Ikeda Terumasa 10/7 [contemporary] | the battle ordered / begun | before 05:39 (before first light) |
| 時ニ東方漸ク白シ | NS image 0114 [Meiji] | Ieyasu rides out | 05:15–05:40 (nautical dawn to 明け六つ) |
| 黎明 | NS image 0114 [Meiji] | East van at the post station, meets Ukita's tail | 05:15–05:45 |
| すでに夜明け方であったろうか | Fuwa memoir [Edo] | Fuwa meets Ozeki | about 05:40–06:10 |
| 夜の明けるに従い、霧も晴れて | Fuwa memoir [Edo] | Fuwa sees the Eastern army | 06:00–06:30 (Shiramine: about sunrise) |
| 夜が明けると; 夜明 | 神戸五兵衛覚書 no. 1330 [Edo] | East attacks Ōtani | about 05:40–06:15 |
| 午前七時 (no fighting yet); "at 7 a.m. the fog …" | NS image 0115 [Meiji]; Murdoch p. 415 | fog standoff | 07:00 |
| 辰の刻 / 辰の剋 | 関原始末記, 黒田家譜 [Edo] | battle begins | fixed 06:45–08:45 (centre 07:45); temporal 07:41–09:43 |
| 時方サニ午前八時頃 | NS image 0115 [Meiji] | Ii and Tadayoshi's first shots | about 08:00 |
| 午前八時 | NS image 0116 [Meiji] | Kuroda's flank attack; Shima wounded | about 08:00 |
| 九時ヲ過ル頃 | NS image 0117 [Meiji] | Ieyasu moves to the post station | after 09:00 |
| 十五日巳之刻関か原へ指懸被為及一戦 | Ishikawa/Hikosaka 9/17 [contemporary] | battle joined | fixed 08:45–10:45 (centre 09:45); temporal 09:43–11:45; **about 10:00** |
| 巳の刻頃、朝霧の絶え間より | 某覚書 no. 1340 [Edo] | banners seen through breaks in the fog | as above, about 10:00 |
| 巳の刻には晴天 | 内府公軍記 [contemporary/early Edo] | sky clear | as above, by about 10:00–11:00 |
| 午前十一時 | NS image 0117 [Meiji] | Ieyasu moves 3–4 chō on | 11:00 |
| 巳午に及べ共勝敗未だ分らざりし | 黒田家譜 [Edo]; 関原軍記大成 | still undecided | fixed 08:45–12:45; temporal 09:43–13:47 |
| 正午頃; 正午過ぎ | Japanese Wikipedia; Goza [modern] | 問鉄砲, Kobayakawa's charge | 11:45–12:30 (solar noon 11:45) |
| 今十五日午刻 | Ieyasu to Date 9/15 [contemporary] | the battle / all taken | fixed 10:45–12:45 (centre 11:45); temporal 11:45–13:47 |
| 午の刻 | 関原始末記 [Edo]; 帖佐宗辰覚書 "然らば午の刻の事成か" [Edo] | end; Kobayakawa's turn | as above |
| 午後ニ至ルモ未タ勝敗ヲ決セス | NS image 0118 [Meiji] | Ishida still fighting | after 12:00 |
| 未の刻 | 関原軍記大成 [Edo] | end of the battle | fixed 12:45–14:45; temporal 13:47–15:48 |
| 未ノ上刻歟 | tale 105 [Edo] | West collapsing | fixed 12:45–13:25; temporal 13:47–14:27 |
| 未ノ中刻歟 | tale 105 [Edo] | Shimazu alone, turns east | fixed 13:25–14:05; temporal 14:27–15:08 |
| 未ノ下刻歟 漸空曇リ雨降レリ | tale 105 [Edo] | council; cloud and rain begin | fixed 14:05–14:45; temporal 15:08–15:48 |
| 時ニ午後二時半 | NS image 0119 [Meiji] | Ieyasu stops the pursuit | 14:30 |
| 申ノ上刻歟 雨降ル〓篠ヲ突ガ如ク | tale 105 [Edo] | breakout fighting, downpour | fixed 14:45–15:25; temporal 15:48–16:29 |
| 日既ニ申ノ中刻ニ近キ頃 | tale 105 [Edo] | Yoshihiro passes south of Ieyasu | fixed about 15:25; temporal about 16:29 |
| 夜ニ入テ亥ノ刻 | 進退秘訣 in tale 105 [Edo] | crossing the Komano pass (reading uncertain) | fixed 20:45–22:45; temporal about 21:45–23:45 |
| 数刻 | 惟新公御日記, via Kasaya [Edo] | before Kobayakawa moved | several × 2 h |
| 一時も | 黒木・平山覚書 no. 1405 [Edo] | Ishida could not hold "even one 刻" | under 2 h |
| 半日ノ間 | Fukushima, NS image 0120 [Meiji] | the whole battle | about 6 h |
| 即時; 即座; 短時間; 一瞬 | Kikkawa 9/17; Jesuit letter [contemporary] | the rout | "at once" (Kasaya: a stock phrase) |

Distances in the sources: 1 ken ≈ 1.82 m, 1 chō = 60 ken ≈ 109 m, 1 ri ≈
3.9 km. 卜斎's fog: 14–15 ken ≈ 25–27 m; when it lifted, 50–100 ken ≈
90–180 m.

## 4. Weather

What the sources say:

- **Night of 20/21: heavy rain.** From the first unit's departure (Meiji,
  NS image 0110); "about midnight, suddenly, like bamboo spears" (Fuwa,
  via `chron-shiramine-ukita.txt` p. 44; Shiramine notes a Shimazu man's
  later account also has heavy rain, via Takahashi 『シン・関ヶ原』 p. 243, not
  read); "豪雨" (Kawai); drizzle turning to a downpour (Murdoch p. 414).
  Shiramine adds that a night march soaked through in late October would
  have been bitterly cold (`chron-shiramine-ukita.txt` p. 46).
- **Dawn: drizzle or rain stopping, thick fog.** "夜來ノ雨霏微トシテ未タ止マス加フルニ大霧眞朦殆ント咫尺ヲ辨セス" ("the night's rain
  still falling as drizzle, and a thick fog besides, so that one could
  hardly see a foot ahead", my translation) (Meiji, NS image 0114);
  "雨降り … 霧深くして十四五間先は見えず", the fog lifting to 50–100 ken and closing
  again (卜斎記, tale 85, image 0084, Edo but by a man on the field); "霧と降雨"
  (内府公軍記); "今朝雨止霧漸ク晴渡リ" (the Shimazu account, tale 105, image
  0098); rain stopped, fog remained, 06:00–07:00 (Kawai).
- **When the fog lifted.** At daybreak (Fuwa: "夜の明けるに従い、霧も晴れて");
  not yet when Fukushima opened fire about 08:00 (Meiji, NS image 0115:
  "此時殘霧未タ霽レス", "the remaining fog had not yet cleared"; Ieyasu "霧仍ホ深クシテ旌旗ノ進退ヲ見ルニ由ナク",
  the fog still too deep to see the flags move); Kobayakawa
  watched "since the fog cleared" (NS image 0117); about 8 the fog rose up
  the slopes of Ibuki and Matsuo (Murdoch p. 415); breaks in the morning fog
  at 巳の刻 (某覚書 no. 1340); clear sky by 巳の刻 (内府公軍記); the general attack
  at 10:00 when the fog cleared (Kasaya p. 215, via Wikipedia). The fog came
  and went (卜斎). **Best reading: thick at dawn, patchy and shifting from
  about 07:30–08:00, gone by about 10:00** **[inferred]**. Fuwa's "fog lifted
  at daybreak" is local and early; he may describe the first thinning.
- **Afternoon: cloud and rain again.** Only the Shimazu account: clouding over
  and rain at 未下刻, a downpour with low black cloud at 申上刻 (tale 105,
  images 0102–0105). Not confirmed elsewhere; marked [Edo].
- **Smoke.** "Smoke … blotted out the sunlight" by 10:00 (NPS, no source).
  The map's gun smoke covers this.
- **Wind: not known.** Murdoch's "westerly October gale … from Lake Biwa" in
  the marchers' faces (p. 414) has no source and is not in the Meiji text;
  leave `wind` out. The Imasu gap does funnel westerlies, but that is
  climate, not a record.

Proposed `weather` for `battle.yaml` (traditional clock of §6):

```yaml
weather:
  text: "Heavy rain fell through the night of 20/21 October as the Western army marched from Ōgaki. At dawn the rain eased to drizzle and a thick fog filled the valley; it came and went through the early morning and had cleared by the hour of the snake (about 10:00). A Shimazu account has rain again in the afternoon, heavy by the breakout. No source gives the wind. Sunrise 06:12, sunset 17:18 (local mean time); a moon two days before full stood high all night above the rain clouds."
  source: "research/notes/time-of-day.md"
  haze:
    - { t: "p19:30", amount: 0.2 }
    - { t: "p23:45", amount: 0.5 }
    - { t: "04:00", amount: 0.8 }
    - { t: "05:40", amount: 0.95 }
    - { t: "07:30", amount: 0.9 }
    - { t: "08:30", amount: 0.65 }
    - { t: "09:30", amount: 0.4 }
    - { t: "10:30", amount: 0.15 }
    - { t: "13:30", amount: 0.15 }
    - { t: "14:15", amount: 0.35 }
    - { t: "15:00", amount: 0.5 }
    - { t: "17:30", amount: 0.45 }
  sun:
    - { t: "p19:30", amount: 0.0 }
    - { t: "07:30", amount: 0.0 }
    - { t: "09:00", amount: 0.15 }
    - { t: "10:30", amount: 0.5 }
    - { t: "12:30", amount: 0.55 }
    - { t: "13:45", amount: 0.3 }
    - { t: "14:30", amount: 0.05 }
    - { t: "17:30", amount: 0.0 }
```

The haze rises from 14:15 and the sun fades from 13:45 to follow the
Shimazu account's rain read in fixed hours (未下刻 14:05–14:45, 申上刻
14:45–15:25), which fits the Meiji clock better than the temporal reading
(§5). If the afternoon rain is thought too weakly attested, keep the haze at
0.15 and the sun at 0.5 to the end. No `wind`.

## 5. How long each phase lasted

| Phase | Traditional (Meiji, Edo chronicles) | Revisionist (letters, memoirs; Shiramine, Takahashi, Andō) | Used in §6 |
|---|---|---|---|
| Night march, head (Ishida), Ōgaki → Sekigahara, about 16 km by Makita ("over 4 ri") | 19:00–01:00, 6 h (NS) | left 夜五つ ≈ 19:45 | 19:45–01:00, 5 h 15 min (about 3 km/h in rain and dark) |
| Night march, whole column (four contingents, about 30,000 men on one road) | Shimazu at 04:00, Ukita after daylight (NS) | Ukita's tail still marching at daybreak (Fuwa) | tail (Ukita) leaves about 23:30, deploys 06:00–06:45 |
| Eastern march, Akasaka → Sekigahara post station, about 12–14 km by the Nakasendō | 03:00 to 黎明, 2 h 45 min (NS) | Tōdō left Tarui before dawn (Takahashi) | van 03:00–05:45; Ieyasu leaves about 05:15, at Momokubari about 07:00 |
| Contact in the fog to the first shots | 05:45–08:00 (NS) | none: fighting from dawn (Fuwa; Shimazu memoirs; Tōdō) | 05:45–08:00, with the rearguard skirmish at 05:45–06:30 |
| Even fighting along the line | 08:00 to about 12:00 (NS; 辰 to 巳午, 黒田家譜); "数刻" (惟新公御日記) | 0 (Shiramine: main body routed "at once" after 巳); Kasaya: skirmish 08:00–10:00, general attack 10:00 | 08:00–11:45 |
| Kobayakawa's charge to Ōtani's death | about 12:00–13:00; Ōtani throws him back twice (NS) | at dawn (Shiramine), or several hours from dawn (Takahashi) | 11:50–12:50 |
| Collapse of Konishi, Ukita, Ishida | 13:00–13:30 (NS order; NPS) | from 巳 (about 10:00), "at once", over by 午 | 12:50–13:30 |
| Shimazu breakout and pursuit | about 13:30–14:30 (NS) | no hour in the letters; Shimazu account 未中–申中: fixed about 13:25–15:25, temporal about 14:27–16:29 | 13:40–14:45 |
| Whole battle, first shots to end of pursuit | 08:00–14:30, 6.5 h (NS); "半日" (Fukushima); 辰 to 午 (関原始末記), 辰 to 未 (関原軍記大成) | about 2 h, 10:00–12:00 (Andō); dawn skirmish plus 10:00–noon (Shiramine) | 08:00–14:45 |

## 6. Recommended clock for the map

**Date: `1600-10-21`** (Gregorian), shown as "Saturday 21 October 1600"
(Keichō 5, 9th month, 15th day). **Local mean time; no `utc_offset`.** JST
(UT+9, adopted in 1888) would be an anachronism and differs by only 6
minutes; the sources' hours are solar, so LMT (which is 15 minutes behind
the sundial, §2) is the honest clock.

The map follows the **traditional account** (the only one with a full
clock, and the one World at War tells, with its hedges); the revisionist
times are given beside it for the notes and the moments' text.

**Start: `p19:30`** (20 October): the Western army in and around Ōgaki just
before the departure at 夜五つ (about 19:45, Ishikawa/Hikosaka), so the map
opens on the night march in the rain that every account has, and the moonlit
cloud. The Kuise skirmish and Ieyasu's arrival (noon to mid-afternoon on the
20th) can go into the opening text; if they must be drawn, start at
`p14:30` and accept five quiet hours.

**End: `17:30`**: the Shimazu clear of the field and gone south by Makita,
the head inspection over, the Mōri and the Nangū contingents leaving, the
Kobayakawa column setting off toward Sawayama, Ieyasu at Ōtani's old camp;
just after sunset (17:18), before civil dusk (17:44). This also leaves room
for the Shimazu account's later breakout. The Mōri withdrawal through the
night (関原軍記大成: gone before dawn on the 16th) is a closing note, not
drawn.

**Clock** (LMT, 21 October unless "p" = 20 October). "Attested" means a
source gives the time, or the order fixes it to an attested time; "estimate"
means this note's fitting, with the reason.

| Time | Event (traditional) | Revisionist | Basis |
|---|---|---|---|
| p19:30 | West in Ōgaki; Shimazu leaves matches burning on bamboo in his camp | same | NS image 0110 (attested, no hour); estimate |
| p19:45 | Head of the column (Ishida) leaves Ōgaki, outer enceinte fired; no torches, horses' mouths bound; by Noguchi onto the Makita road | same | Ishikawa/Hikosaka 夜五つ (attested); NS 19:00 |
| p21:00 | Shimazu marching; then Konishi | same | NS order (attested); hour estimate (column spacing) |
| p23:30 | Ukita, the last contingent, on the road; Ishida rides ahead to Okagahana, Matsuo, Yamanaka | Ōtani or Kobayakawa last (Takahashi; Shiramine 2019) | NS images 0110–0111 (order attested); hour estimate (Ukita arrives at dawn) |
| p23:45 | Heavy rain from about midnight; Nishio's report reaches Ieyasu at Okayama (夜半) | same | Fuwa (Edo memoir); NS image 0111 |
| 01:00 | Ishida at Koseki; Sasao occupied, Shima and Gamō in front behind palisades | West into the hills at Yamanaka (Shiramine) | NS image 0112 (attested) |
| 02:00 | Ieyasu has the news | same | NS image 0114; Kawai |
| 03:00 | East marches from Akasaka in two columns, Fukushima left, Kuroda right | Tōdō leaves Tarui before dawn | NS image 0114 (attested) |
| 04:00 | Shimazu at Koike; Konishi next | same | NS image 0112 (attested) |
| 04:43 | Moonset (west) | — | computed |
| 05:15 | Ieyasu rides out as the east pales | — | NS image 0114 (attested); nautical dawn 05:16 |
| 05:39 | 明け六つ | — | computed |
| 05:45 | Fukushima's van runs into Ukita's baggage at the post station crossroads; Fuwa's rearguard fight with Ozeki in fog and drizzle; the East halts | same; Shiramine: Ukita's rear caught on the march | NS image 0114 黎明; Fuwa "夜明け方" (attested) |
| 06:12 | Sunrise (103°), hidden | — | computed |
| 06:00–06:45 | Ukita deploys before Tenmanyama; Ōtani's line behind the Fujikawa | dawn: Tōdō, Kyōgoku and Kobayakawa attack Ōtani (stage 1) | NS image 0112 (order); Shimazu memoirs, Ikeda "未明" (revisionist); estimate |
| 07:00 | Fog; no fighting; Ieyasu halts at Momokubari-yama | Ōtani under attack | NS image 0115 (attested) |
| 08:00 | Ii and Tadayoshi with 30 horsemen fire on Ukita; Fukushima's musketeers open; Tōdō, Kyōgoku on Ōtani; Oda and others on Konishi; Kuroda, Hosokawa, Tanaka on Ishida | Kasaya: skirmishing begins about 08:00 | NS image 0115 "午前八時頃"; 辰の刻 (Edo) |
| 08:15 | Kuroda's picked unit round Iwate-yama strikes Ishida's front flank; Shima Sakon wounded | — | NS image 0116 (about 08:00); NPS about 09:30 |
| 08:30–09:00 | Akashi drives Fukushima back several chō, flags swaying; Ōtani's front crosses the Fujikawa; Konishi's front breaks; Shimazu refuses Ishida | — | NS images 0115–0116 (order attested); estimate |
| 09:00 | Ishida's signal fires on Maruyama and Tenmanyama; no answer; Kikkawa holds the Mōri on Nangū | — | NS image 0116 (order attested); hour estimate (before Ieyasu's move after 09:00) |
| 09:15 | Ieyasu moves to the east entrance of the post station | — | NS image 0117 "九時ヲ過ル頃" |
| 10:00 | Fog gone; Honda Tadakatsu breaks into the centre | **巳の刻: the main battle joined; the Western main body routed at once (stage 2)** | 内府公軍記 巳の刻 晴天; NS image 0117; Ishikawa/Hikosaka |
| 11:00 | Ieyasu moves 3–4 chō on; Ishida visits Shimazu (NPS) | rout and pursuit | NS image 0117; NPS |
| 11:45 | Ieyasu's 問鉄砲 at Matsuo (solar noon) | not historical (first in the 1660s–80s) | NS image 0117; 黒田家譜 (Edo); Goza "正午過ぎ" |
| 11:50 | Kobayakawa charges Ōtani; 600 musketeers | turned at the start (Jesuit letter) | NS images 0117–0118; Wikipedia 正午頃 |
| 12:00 | **Ieyasu's 午刻** | **all over: "悉討捕候"** | Ieyasu to Date (contemporary) |
| 12:00–12:30 | Ōtani throws Kobayakawa back twice; Okudaira Sadaharu killed | — | NS image 0118 (attested order); estimate |
| 12:30 | Wakisaka, Kutsuki, Ogawa, Akaza turn on Tōdō's flag; Toda and Hiratsuka killed | — | NS image 0118; estimate |
| 12:50 | Ōtani kills himself | — | NS image 0118; estimate |
| 13:00 | Konishi breaks, then Ukita; Akashi stops Ukita's last charge | — | NS image 0118; NPS 13:00; Shimazu account 未上刻 (fixed 12:45–13:25) |
| 13:30 | Ishida breaks after 7–8 rounds; Gamō killed; flight north-west toward Ibuki | — | NS image 0118; NPS 13:30 |
| 13:40 | Shimazu alone; Toyohisa and Morijun dissuade Yoshihiro; the charge south-east, standards thrown away | — | NS image 0119; Shimazu account 未中刻 (fixed 13:25–14:05) |
| 14:00 | Rain and low cloud begin | — | Shimazu account 未下刻 (fixed 14:05–14:45) (Edo); estimate |
| 14:10 | Toyohisa turns back and is killed (Uzusaka by tradition); Morijun killed at Makita-Ueno | — | NS image 0119; place: `wpja-toyohisa.txt`, `wpja-noki-guchi.txt`; estimate |
| 14:25 | Tadayoshi wounded; Ii shot from his horse by Kashiwagi Gendō | — | NS image 0119; tale 105; estimate |
| 14:30 | Ieyasu stops the pursuit; the Shimazu, about 80, cross the Makita river south | Shimazu account: passing Ieyasu at about 申中 (fixed 15:25, temporal 16:29) | NS image 0119 "午後二時半" (attested) |
| 15:00 | Head inspection on the Fujikawa heights south-west of Tenmanyama; Kobayakawa apologises; Natsuka and Chōsokabe flee toward Ise; Kikkawa and Hidemoto toward Ōmi | — | NS image 0120 (order attested); NPS 14:30; estimate |
| 16:00 | Kobayakawa, Wakisaka, Kutsuki set off for Sawayama; Ii to Imasu; the rest bivouac at Yamanaka, Sekigahara, Nogami | — | NS image 0120 (attested, no hour); estimate |
| 16:18 | Moonrise (77°), 98 % lit, behind cloud | — | computed |
| 17:18 | Sunset (257°) | — | computed |
| 17:30 | End: Ieyasu in Ōtani's old camp | — | NS image 0120; computed civil dusk 17:44 |

Uncertainties to state on the map: every hour before 08:00 and after 14:30
is the Meiji text's or an estimate; the hours between rest on the Edo 刻
(辰, 巳午, 午) read as fixed hours by the clock; the revisionist reading
compresses 08:00–14:30 into about two hours from 10:00, after a dawn fight
on the Ōtani front (`chronology.md` §C2, D5–D8).
