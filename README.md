# The Battle of Sekigahara, 21 October 1600

The night march and the day, from the Western army coming out of Ōgaki in the
rain to the evening after the Shimazu breakout: part of
[World at War](https://matsakelarsson.github.io/world-at-war/#/war/sekigahara-campaign/4),
where it opens from the Sekigahara campaign's step "The battle of Sekigahara".

**Site:** https://matsakelarsson.github.io/waw-battle-sekigahara-1600/
(`#/t/13:45+1/follow/shimazu-yoshihiro` is Shimazu Yoshihiro cutting his way
out through the Eastern army).

- 72 units. The East: Ieyasu's van, guard and rear; Ii, Tadayoshi and
  Honda; Fukushima's three sonae; Kuroda and his flank party, Takenaka,
  Hosokawa, Katō, Tanaka, Tsutsui, Ikoma and Kanamori against Ishida; Tōdō and
  Kyōgoku against Ōtani; Oda Yūraku, Furuta, the yoriai-shū, Terasawa, Arima
  Noriyori and Wakebe against Konishi; Ikeda, Asano, Yamauchi and Arima
  Toyouji facing Nangū. The West: Shima, Gamō and Ishida's two bodies; the
  three Shimazu bodies; Konishi's two; the four Ukita lines and Kawajiri;
  Ōtani's front, Kinoshita, Hiratsuka, Toda and Ōtani's own 600; Kobayakawa's
  four bodies and the four on Hirano; Mōri Hidemoto, Kikkawa, Ankokuji,
  Natsuka and Chōsokabe on and round Nangū. The seven bodies that turned are
  drawn again on the Eastern side from the minute they turned.
- 26 people to follow: Ieyasu, Ii, Tadayoshi, Honda, Fukushima, Kuroda and
  Tōdō; Ishida, Shima Sakon, Gamō, Shimazu Yoshihiro and Toyohisa, Chōjuin
  Moriatsu, Konishi, Ukita, Akashi, Ōtani, Hiratsuka and Toda; Kobayakawa and
  Wakisaka; Mōri Hidemoto, Kikkawa, Ankokuji, Natsuka and Chōsokabe.
- 25 moments, from 21:00 on 20 October to 16:30 on the 21st.

The map draws the **traditional account**, the Army General Staff's history of
1893 and the Edo chronicles behind it, the only one with a clock for the whole
day. The **revisionist account** of Shiramine Jun and others (the West in the
hills at Yamanaka, Ōtani destroyed at dawn, Kobayakawa turning at the start,
the main body routed at once after 10:00, all over by noon) is given in the
moments wherever the two part, and in the notes. Times are local mean time;
the sources' unequal hours are converted, with both readings where they
differ by much (sunrise 06:12, sunset 17:18).

## Sources

- The letters of 1600 (Ieyasu to Date Masamune; Ishikawa and Hikosaka;
  Kikkawa; Konoe Sakihisa; the Jesuit annual letter), read where modern
  papers quote them; retainers' memoirs (Fuwa Kuzaemon, the Shimazu men,
  Itasaka Bokusai); the Edo chronicles, mostly second-hand
- 日本戦史 関原役 (1893), the NDL scans; Shiramine Jun's papers in the Beppu
  University repository; Takahashi Yōsuke, Kawai Atsushi, Goza Yūichi, Andō
  Yūichirō; Murdoch (1903); the National Park Service; the Wikipedias
- GSI elevation tiles and the Meiji 1:20,000 sheets (出典：国土地理院ウェブサイト),
  今昔マップ on the web, Gifu prefecture's and Sekigahara town's pages for the
  camp markers, and OpenStreetMap

What each source says, marked contemporary, Edo, Meiji, modern or inferred,
is in `research/notes/`.

## The ground

The map runs about 10.6 km by 6.4 km, from Yamanaka and the Fuwa barrier to
Tarui, and from Sasaoyama to Kurihara and Makita.

**Relief.** From GSI's elevation tiles (DEM5A from laser survey, DEM5B and
DEM10B where it has none), smoothed over 30 m, contours every 10 m. The
railways, the Shinkansen, the Meishin motorway and its links, the main roads,
the quarries, the golf courses, the industrial ground and the dam lake are
left out and filled in from the ground round them.

**Estimates.** These are drawn by estimate, and each says so on the map: the
rice paddies (most of them reaped, soaked by the night's rain) from
GSI's layer of the Meiji sheets; the dry fields of the fans; the hills as
cut-over grass and brush with woods above; the villages, as their 1891 cores
made smaller; the three old roads, routed along today's lanes between the
places the sources fix; Ishida's palisades; and the units' positions between
the moments the sources tell. The camp markers set up from 1931 on give the
traditional places, not surveyed ones.

How each was made: `research/README.md`.

## Working on it

`battle.yaml` is made by `node tools/research/assemble.mjs` from
`research/battle.in.yaml` and the scripts beside it; edit those, not
`battle.yaml`. Then `node tools/terrain.mjs` (when the relief changes) and
`npm run build`. `npm run tracks` lists what the build does not check
(findings the battle means are in `research/check-allow.txt`). The rest is
in `BATTLES.md`.

## Licence

GPL-3.0, as World at War, with the attribution terms in NOTICE.md.
