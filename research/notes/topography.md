# The ground of Sekigahara, 21 October 1600

What the ground was like on the day (Keichō 5, 9th month, 15th day), for
drawing `terrain` in `battle.yaml`. This note covers:

- the camp-site markers and monuments, and how far each stands from where its
  contingent stood;
- the hills and the passes;
- the streams and ponds;
- the roads of 1600, the Fuwa barrier site and the villages;
- the ground cover;
- the modern works to leave out of the relief;
- licences, and the view.

Every coordinate is `[lon, lat]` (WGS 84). Heights are metres above Tokyo Bay
mean sea level from the GSI elevation grid (`downloads/gsi-dem.json/.bin`,
built by the main agent from DEM5A/5B/10B), unless said otherwise. The words
**sure**, **fair** and **guess** say how far to trust a position.

Sources are marked like this:

- **[attested: …; file]**: an Edo-period or contemporary source;
- **[Meiji: …; file]**: the General Staff history of 1893 (日本戦史 関原役) or
  the Meiji maps;
- **[modern: …; file]**: present-day scholarship, survey, guide or map.

Contemporary means letters of the 9th month of 1600 and the 1601 内府公軍記.
Edo-period means 関原始末記 (1656), 黒田家譜 (1687), 関原軍記大成 (1713),
朝野舊聞裒藁 (1840s) and the 大垣藩地方雑記. Those are read here only as quoted in
Japanese Wikipedia (`topo-wp-ja-関ヶ原の戦い.wikitext`; `wpja-haichi.wikitext`, a
file another note fetched) and in Shiramine 2013.

Japanese names are given once in kanji, then romanised. The forces, people and
timing are in the other notes of this folder (`forces.md`, `chronology.md`,
`people.md`, `time-of-day.md`); this note only places things. The places, with
coordinates, are also in `notes/sites.json`.

**A warning that runs through the whole note.** The battlefield as visitors
see it is a layout of stone posts. The national historic site was designated
in 1931, and the posts were set up from 1935 on. Ieyasu's last camp has an
earth mound and rampart, built in 1841. The markers follow the Edo-period
picture of the battle, by way of the General Staff map of 1893. Shiramine Jun
(白峰旬) and others argue that this picture is largely a later construction,
and that the Western army fought at Yamanaka (山中), not in a crescent round
the basin. § 1 gives the markers. § 1.3 gives the two placements side by
side.

## Files

| File | What it is |
|---|---|
| `fetch.d/topography.sh` | Fetches everything below into `downloads/` (git-ignored). It skips files already there unless `REFETCH=1`, and stops on the first failure. A 404 on a map tile is only noted, in `topo-tiles/<set>/missing.txt`. |
| `notes/sites.json` | 72 named places (markers, monuments, summits, village cores, ponds, the barrier) with lon/lat, what each marks, source and trust. The fetch script reads it for the GSI point heights. |
| `queries/osm-named.overpassql` | Places, peaks, historic, memorials, tourist points and places of worship, plus a name filter (陣, 首塚, 決戦, 不破 …), bbox 35.29–35.41 N, 136.40–136.60 E. Answer: `downloads/topo-osm-named.json`. |
| `queries/osm-water.overpassql` | Waterways, water, wetland, springs, reservoirs. Answer: `downloads/topo-osm-water.json`. |
| `queries/osm-roads.overpassql` | Roads named 中山道, 北国, 伊勢, 牧田, 街道, 往還 or 旧道; historic routes; minor roads in the valley. Answer: `downloads/topo-osm-roads.json`. |
| `queries/osm-modern.overpassql` | Main roads, railways, cuttings, embankments, dams, quarries, industry, built-up land, golf, sports grounds, car parks, power. Answer: `downloads/topo-osm-modern.json`. |
| `queries/osm-landcover.overpassql` | Farmland, paddy, orchards, woods, scrub, grass. Answer: `downloads/topo-osm-landcover.json`. |
| `queries/wikidata-sites.sparql` | Wikidata items within 12 km of [136.47, 35.362]. Answer: `downloads/topo-wikidata-sites.json`. |
| `downloads/topo-kankou-gifu-NNNN.html`, `topo-kankou-gifu-positions.tsv` | Gifu prefecture tourist pages (岐阜県観光連盟), one per marker. Each page's map link gives the marker's position; the TSV lists them. |
| `downloads/topo-sekigahara1600-spot-*.html` | The town's spot pages (関ケ原観光ガイド) for six markers, with a map centre. |
| `downloads/topo-sekigahara1600-map-{a,b,c}.pdf/.txt` | The town's tourist maps. Map c is the Jinshin war map (壬申の乱史跡めぐり), which places 自害峯. |
| `downloads/topo-commons-positions.json` | Wikimedia Commons photographs of the markers ("Site of … Position"). Five are geotagged. |
| `downloads/topo-gsi-heights/<id>.json` | GSI elevation API at each place in `sites.json` (DEM5A where surveyed). |
| `downloads/topo-tiles/omi-2man/{15,16}` | 今昔マップ on the web, 近江 set: the 1:20,000 仮製地形図 of 1891–1909, west of about 136.494 E. The sheet 関ケ原 was surveyed in 1891. |
| `downloads/topo-tiles/chukyo-2man/{15,16}` | 今昔マップ, 中京圏 set: 1:20,000 sheets of 1888–98, east of about 136.494 E (Nogami, Tarui, Nangū, Makita). |
| `downloads/topo-tiles/ort_old10/{15,16}` | GSI aerial photographs, 1961–69. |
| `downloads/topo-tiles/swale/15` | GSI 明治期の低湿地: paddy, deep paddy, marsh, gravel, water and levees, digitised from the Meiji maps. |
| `downloads/topo-wp-ja-*.wikitext`, `topo-wp-en-*.wikitext` | Wikipedia: the battle, the hills, roads, post stations, the barrier, the shrine, rivers, modern works, commanders. |
| `downloads/topo-bunka-172115.html/.txt` | Agency for Cultural Affairs entry for the national historic site 関ヶ原古戦場 附 徳川家康最初陣地・最後陣地, with the 1931 description. |
| `downloads/topo-nakai-2026-fuwa-koseki.pdf/.txt` | Nakai Masayuki, もう一つの不破「関」――小関をめぐって, 立命館文學 696 (2026). |
| `downloads/topo-gifu-kenpaku-fuwa.pdf`, `topo-gifu-pref-*.pdf` | Gifu prefectural museum note on the barrier site; prefecture papers on the battlefield. |
| `downloads/topo-gendai-160532.*`, `topo-agora-231127082504.*` | Takahashi Yōsuke's revisionist placement (現代ビジネス, 2025) and Goza Yūichi's critique (アゴラ, 2023). |
| `downloads/topo-gsi-terms.*`, `topo-gsi-tile-list.*`, `topo-gsi-meiji-lowland-legend.*` | GSI terms of use, tile list and lowland legend. |

Files of the other notes cited here (fetched by the chronology and forces
blocks):

- `chron-nihonsenshi-honpen.txt`: 日本戦史 関原役, 1893, the narrative, with its
  description of the field, images 0111–0113;
- `chron-shiramine-fujinzu-2013.txt`: Shiramine, 関ヶ原の戦いの布陣図に関する考察;
- `wpja-haichi.wikitext`: 関ヶ原本戦の配置, the Edo placements;
- `forces-shiramine-otani-nangu-2025.txt`.

The elevation grid is the main agent's: `downloads/gsi-dem.json` + `.bin`,
w 136.375, s 35.295, e 136.595, n 35.415, 4400 × 2667 float32, north row
first. Sampled here with a small script, at a point and as the highest cell
within a radius. The GSI elevation API (`topo-gsi-heights/`, 5 m laser data at every place
except Bodaisan) agrees with the grid within 0.5 m at all the summits.

## Sources used

Contemporary and Edo-period, at second hand (as above):

- Letter of Ishikawa Yasumichi and Hikosaka Motomasa, 9/17: the battle was at
  巳刻; the enemy held a 切所 (defile).
- Konoe Sakihisa's letter: "they climbed the mountain"; fighting at 青野ヶ原.
- 内府公軍記 (1601): Ishida, Konishi and Shimazu crossed the 藤子川 (Fujikawa)
  and camped south of 小関村, facing south-east; Ōtani and others at 石原峠.
- The Edo placements in `wpja-haichi.wikitext`.

Meiji:

- 日本戦史 関原役 (General Staff, 1893), the description of the field and the
  deployments (`chron-nihonsenshi-honpen.txt`, images 0111–0113).
- The 1:20,000 仮製地形図「関ケ原」 (surveyed 1891) and the 中京圏 sheets (1888–98)
  through 今昔マップ.
- GSI's lowland layer drawn from those maps.

Modern, fetched and read:

- Agency for Cultural Affairs, designation text of 1931 (`topo-bunka-172115.txt`).
- Nakai 2026 on the Fuwa barrier, the 小関 earthworks and the old roads.
- Shiramine 2013 on the deployment maps (`chron-shiramine-fujinzu-2013.txt`).
- Takahashi 2025 (`topo-gendai-160532.txt`); Goza 2023 (`topo-agora-231127082504.txt`).
- Gifu prefecture tourist pages and the town's maps and spot pages.
- OpenStreetMap (Overpass, December 2026); Wikidata; Wikimedia Commons.
- Wikipedia ja/en (`topo-wp-*.wikitext`).
- GSI aerial photographs 1961–69 and the elevation API.

Could not get:

- Koike Echika's 2026 Waseda paper on how the deployment was pictured
  (`waseda.jp/flas/rilas/…/346-321_Echika_KOIKE.pdf`): 403 to scripts.
- The 中山道分間延絵図 (1806), vol. 18 (Tarui, Sekigahara, Imasu): held at the
  Tokyo National Museum and published in facsimile (東京美術), but not online.
- GSI `ort_USA10` (US Army photographs of 1945–50): no tiles over Sekigahara.
  Nakai cites a 1947 USA-R443 photograph, which is not online as tiles.
- Gifu prefecture attachment 382755.pdf: 404.
- The 1887 迅速測図 sheets 垂井 and 関ケ原村, cited by Nakai: not found online.

Not open, so cited only through the above: Shiramine's books (2014, 2019);
Senda Yoshihiro's lidar study of Tamajō and Nangū; Kasaya Kazuhiko; Watanabe
Daimon; Mitsunari Junji.

## 1. Camp-site markers (陣跡) and monuments

### 1.1 Markers in the valley

Position from the Gifu prefecture page for each marker (`topo-kankou-gifu-NNNN.html`,
id in the table). Each was checked against OpenStreetMap
(`topo-osm-named.json`) where mapped; the two agree within 10–25 m. Height
from the grid. **Distance** is from the marker to where the contingent
traditionally stood (NS = 日本戦史 1893, the source of the marker layout) and,
where they differ, to the revisionist place (§ 1.3).

All markers are **[modern: set up from 1935; positions sure]**. What they mark
is the Edo/Meiji placement, **[Meiji]**.

| Marker | id | lon, lat | m | Marks | Distance from where the contingent stood |
|---|---|---|---|---|---|
| 笹尾山・石田三成陣跡, Ishida, Sasaoyama | 6731; OSM n2418509289, board n7652800825 | 136.45892, 35.37184 | 195 | Ishida | On the traditional spot: the summit (200 m) is 90 m NW. Revisionist: Ishida at Jigaimine (1.6 km SSW) or Tamajō (2.3 km WSW). The circular rise on the summit is "unlikely to be a battle camp" (Nakai 2026). The palisades and fences there are modern reconstructions |
| 島左近陣跡, Shima Sakon | 6734 | 136.45969, 35.37115 | — | Shima Sakon, Ishida's front | NS: Shima and Gamō at Koike, SE of Koseki, behind a double palisade. The marker stands 100 m SE of Ishida's, at the foot. Koike was 200–400 m to the SE, so the marker is fair as a centre for the front |
| (no marker found) Gamō | — | — | — | Gamō Yorisato (郷舎) | A marker exists (Commons "Site of Gamō Satoie's Position.jpg", not geotagged), but its position was not found. NS puts him with Shima, so draw him beside Shima Sakon |
| 島津義弘陣跡, Shimazu | 6726; OSM n4533350792 | 136.45915, 35.36707 | 151 | Shimazu Yoshihiro | NS: 1.5 chō (160 m) to Ishida's right, at Koike village, facing SE. The marker is 530 m S of Ishida's, at the SE edge of Koseki village (1891). Fair. Takahashi: Shimazu 1.5 chō west of Ishida on a hill at Fujishita, with Toyohisa south of the road (revisionist; about 1.2 km SW of the marker) |
| 北天満山・小西行長陣跡, Konishi | 6724 | 136.45800, 35.36595 | — | Konishi | NS: facing the 寺谷川, backed by the knoll N of Tenmanyama. The marker stands at the east foot of North Tenmanyama (top 196 m, 145 m NW). Fair |
| 南天満山・宇喜多秀家陣跡, Ukita | 6722 | 136.45495, 35.36282 | — | Ukita | NS: before Tenmanyama, its right wing on the Nakasendō, 500 m S. The marker is at the SE foot of South Tenmanyama. Shiramine 2026: Ukita's camp was near 自害峯 (Fujishita), 560 m S, across the Fujikawa |
| 開戦地, opening of the battle | 6729; OSM n2919862274 | 136.45850, 35.36549 | 144 | Where Fukushima (or Ii) met Ukita | Designated area of 1931: from the south foot to the east foot of Tenmanyama. Traditional only |
| 大谷吉継陣跡, Ōtani | 6718; board OSM n7618992328 (136.45037, 35.35852) | 136.45058, 35.36012 | — | Ōtani's main body | NS: Ōtani first on the Yamanaka heights. Then the front (Ōtani Yoshikatsu, Kinoshita, Hiratsuka) moved forward behind the Fujikawa, and the main body (600) stood 8 chō (870 m) behind the road. The marker is on the Yamanaka heights, 270 m SSE of the grave. Shiramine 2025 even puts Ōtani below Nangū, near 青野ヶ原, about 9 km E (§ 1.3) |
| 平塚為広碑, Hiratsuka stele | 6823 (town page centre 136.45172, 35.36028) | 136.45390, 35.36028 | — | Hiratsuka (and Toda), Ōtani's front | Said to stand where he fell. Toda has no marker; NS puts him on Ōtani's left, so draw Toda 100–200 m S of Hiratsuka |
| 大谷吉継の墓, Ōtani grave (and Yuasa Gosuke) | 6719, 6720 | 136.44962, 35.36245 | — | Ōtani | A five-ring stone, 3 shaku 4 sun high, said to have been set up by the Tōdō family soon after the battle **[modern: 1931 designation text; topo-bunka-172115.txt]**. On the west knoll of Tenmanyama, 100 m S of its 175 m top |
| 松尾山・小早川秀秋陣跡, Kobayakawa | 6715 | 136.45432, 35.34708 | 292 | Kobayakawa | On the summit and its fort, as NS has it. The Senda lidar study and Shiramine 2016/2025 put him at the foot towards Sekigahara by the time of the fight. One candidate is the 168 m knoll NE of the summit (136.46412, 35.35064), 1.0 km away (guess) |
| 小早川秀秋陣跡 board at the foot | OSM n7652800805 | 136.46139, 35.35202 | 103 | Trailhead board only | — |
| 脇坂安治陣跡, Wakisaka | 6815; town page 136.45892, 35.35445 | 136.45919, 35.35422 | 111 | Wakisaka; Kutsuki, Ogawa and Akaza stood with him | NS: the four on 平野 (Hirano), the high ground at the NE foot of Matsuoyama, linked to Ōtani across the Nakasendō. The Hirano top (125 m) is 130 m NW of the marker. Kutsuki, Ogawa and Akaza have no marker found: draw them on Hirano, beside Wakisaka, between the marker and Matsuoyama's foot. 大垣藩地方雑記: Ogawa at 田中村, Akaza at Fujishita (guess) |
| 桃配山・徳川家康最初陣跡, Ieyasu's first camp | 6727; footway OSM w177972681 | 136.48866, 35.36549 | 105 | Ieyasu at dawn | On a low step at the north end of Momokubariyama, beside the Nakasendō. The top (125 m in the grid) is 150 m SSW; Wikipedia gives 104 m, which fits the marker step, not the top. In 1931 the site was grass with young cedar and cypress |
| 徳川家康最後陣跡・床几場, Ieyasu's last camp, Jinbano | 6728; OSM n573247665 | 136.46516, 35.36558 | 136 | Ieyasu's forward post and the head inspection | The site is right of the Hokkoku road, NW of the station. The earth rampart and mound were built in 天保12 (1841), by order of the shogunate, by the Takenaka lords **[modern: 1931 designation text]**. So the mound is an Edo-period work; leave it out of the relief (it is below the grid's smoothing anyway). The 1931 text puts it 6 chō NW of the station; it is 500 m WNW of today's station. NS: Ieyasu moved forward to the east edge of the post town after about 09:00, then 3–4 chō further about 11:00. That puts his 11:00 post about [136.474, 35.364], inside the east end of the 1891 town; the marker is 0.8–1 km further WNW. The marker follows the tradition of the head inspection, which need not be the 11:00 post (fair) |
| 松平忠吉・井伊直政陣跡, Ii and Tadayoshi | 6725 | 136.46828, 35.36361 | — | Ii and Matsudaira Tadayoshi | NS: north of the Nakasendō, east of the post town. The marker is in the town by the East mound, so it is fair. Shiramine 2013: Ii stood beside Fukushima, not behind him |
| 本多忠勝陣跡, Honda | 6812; town page 136.47315, 35.36038 | 136.47301, 35.36011 | — | Honda | NS: first guarding the Makita road against Nangū, then the centre. 朝野: at 十九女池 at the start (pond 450 m ESE) |
| 福島正則陣跡, Fukushima | 6721; OSM n4802727322 | 136.46113, 35.35914 | 124 | Fukushima | 朝野: south of the main road, backed by the 関明神 wood. The marker is at the east gate of the old barrier. Fair as the rear of his line; his front faced Ukita 500–700 m NW |
| 藤堂高虎・京極高知陣跡, Tōdō and Kyōgoku | 6816; OSM n4803331324 | 136.46431, 35.35941 | 126 | Tōdō and Kyōgoku | NS: on Fukushima's left, facing Ōtani. In fact the marker stands 290 m E of Fukushima's, behind him. Fair |
| 西首塚, West head mound | 6713 | 136.46505, 35.36065 | — | Heads buried after the battle | A small mound with three old hinoki and two small Kannon halls, 5 chō W of the station **[modern: 1931 designation text]**; 関ヶ原2236. Draw as a monument |
| 東首塚, East head mound | 6714; OSM n573247657 | 136.46801, 35.36366 | 127 | Heads buried by Takenaka Shigekado | A round mound, 5 ken round and 5 shaku high, 5 chō NW of the station **[modern: 1931 designation text]**; 関ヶ原908-3 |
| 田中吉政陣跡, Tanaka | 6825; OSM n573247666 | 136.46570, 35.36519 | — | Tanaka | NS: north of the road, the left of the northern group, facing Ishida. The marker is beside Ieyasu's last camp, 1 km SE of Sasaoyama. Fair |
| 細川忠興陣跡, Hosokawa | 6828; board OSM n7652800817 | 136.46788, 35.36835 | 135 | Hosokawa | NS: between Katō and Kuroda. Katō, Tsutsui, Ikoma, Kanamori have no marker; NS puts them north of the road between Tanaka and Kuroda, in the line Tanaka–Hosokawa–Okayama |
| 黒田長政・竹中重門陣跡／岡山烽火場, Kuroda and Takenaka, Okayama | 6723; OSM n573731378 | 136.47066, 35.36942 | 164 | Kuroda, Takenaka; signal fire | On Okayama (丸山 in NS, a knoll at the SW foot of 岩手山). Summit 165 m, 15 m away. The 1931 text puts the signal-fire site 3 chō N of the station. Fair. NS notes that this 丸山 differs from the 丸山 that is part of Sasao |
| 決戦地, decisive fight | 6730; OSM n2418518526 | 136.46161, 35.37043 | 159 | The fight below Sasaoyama | Designated area of 1931. Traditional only |
| 薩摩池, Satsuma pond | 6829 | 136.45686, 35.36849 | — | The pond by the Shimazu camp (by name only) | A pond is there on the 1891 sheet |
| 奥平貞治の墓, Okudaira grave | 6824 | 136.44331, 35.37291 | — | Ieyasu's monitor with Kobayakawa, killed by Ōtani's men | 1.5 km NW of the Ōtani markers, at the foot of the hills near Tama. It shows only where he was buried, not where he fell |
| 山内一豊陣跡, Yamauchi | 6820; OSM n7656276348 | 136.49206, 35.36721 | 87 | Yamauchi | NS: a reserve against Nangū. Nogami, beside the Nakasendō, 330 m E of Momokubari. Fair |

Contingents with no marker found (Terasawa, Oda Nagamasu, Furuta, Arima,
Wakebe, the 寄合衆): NS and 朝野 put them in the centre, east of Tadayoshi.
Draw them between the Ii marker and Momokubariyama, astride the Nakasendō
(guess). Their placing is the forces note's business.

### 1.2 Markers round Nangūsan and towards Tarui

All from the Gifu prefecture pages **[modern; positions sure]**.

| Marker | id | lon, lat | m | Marks | Distance from where the contingent stood |
|---|---|---|---|---|---|
| 毛利秀元陣跡, Mōri Hidemoto | 6879 | 136.51749, 35.34693 | 402 | Mōri Hidemoto | On the 404 m peak east of the summit (summit 419.7 m at 136.50868, 35.34789, 800 m W). It has earthworks facing Ōgaki and no view of Sekigahara (Wikipedia, 南宮山). The Senda lidar study finds no camp on the summit, and Shiramine puts the Mōri at the north foot near the shrine, 1.5–2 km N (revisionist) |
| 吉川広家陣跡, Kikkawa | 6869 | 136.51916, 35.36106 | 81 | Kikkawa | At the north foot, west of 不破高校, below 朝倉山 (253–257 m, 600 m W). NS has Kikkawa "below Hidemoto, in front", which fits the foot |
| 安国寺恵瓊陣跡, Ankokuji | 6871 | 136.52233, 35.35852 | 82 | Ankokuji | By the trailhead, through the torii of Nangū Taisha. Wikipedia: the real remains are east of 東蛇溜池. NS: at 岡ヶ鼻 (Okagahana), the east foot of Nangū. Fair |
| 長束正家陣跡, Natsuka | 6872 | 136.53760, 35.34539 | 26 | Natsuka | NS: Okagahana, with Ankokuji. The marker is at the SE foot, 2.0 km SE of Ankokuji's. Fair |
| 長宗我部盛親陣跡, Chōsokabe | 6873 | 136.53888, 35.33547 | 39 | Chōsokabe | Kurihara (栗原山). A second listing, 栗原九十九坊跡 (kg 6877, 136.53459, 35.33410), is the old mountain temple. Kuriharayama top 225 m at 136.53258, 35.33817, 600 m WNW. Fair |
| 浅野幸長陣跡, Asano | 6867; OSM n7657875940 | 136.51170, 35.37076 | 62 | Asano | At the Tarui milestone mound (垂井一里塚), "between Tarui and Nogami" (NS). Sure as tradition |
| 池田輝政陣跡・春王安王墓, Ikeda | 6868 | 136.52303, 35.36846 | — | Ikeda | NS: 御所野 (Goshono), SW of Tarui. The marker is beside the graves of Haruō and Yasuō. Fair |
| 南宮大社, Nangū Taisha | 6870; OSM w838553678 | 136.52523, 35.36074 | — | Shrine | Burnt in 1600, rebuilt in 1642 by Tokugawa Iemitsu (Wikipedia). The great torii (OSM w820274004) is dated 1642. Draw the shrine as a point only |

### 1.3 Traditional against revisionist placement

| | Traditional (Edo maps → NS 1893 → markers) | Revisionist |
|---|---|---|
| Who argues | NS 1893, after the Edo maps (Shiramine's families A and B); the 1931 designation and the 1935 markers | Shiramine Jun (2013 on; 2016; 2025; 2026); Takahashi Yōsuke (2025); Senda Yoshihiro and NHK (2020) on lidar; Tonooka. Goza Yūichi (2023) disputes the sources (the Inaba genealogy and others) |
| Western main body | A crescent round the west of the basin. Ishida on Sasaoyama; Shimazu at Koike; Konishi and Ukita at the foot of Tenmanyama; Ōtani at Yamanaka; the four on Hirano; Kobayakawa on Matsuoyama | Close together at **Yamanaka**, facing east, west of the basin. Ishida's real HQ was at 玉城 (Tamajō, 307 m, castle earthworks in the lidar) or on 自害ヶ岡 at Fujishita. Ukita near 自害峯. Shimazu on a hill north of the road, with Toyohisa south of it. Ōtani forward, on the hill "Sekigahara" on the east bank of the Fujikawa **[modern: Takahashi; topo-gendai-160532.txt]** |
| Ieyasu's letter and others | — | Ieyasu wrote that the battle was at 山中. Konoe: the West "climbed the mountain". The 9/17 letter: the enemy held a 切所 (defile) (via `topo-wp-ja-関ヶ原の戦い.wikitext`) |
| Kobayakawa | On the summit | At the foot towards Sekigahara (lidar); he turned at the start, about 10:00 |
| Mōri on Nangū | Hidemoto on the summit, Kikkawa below | No camp on the summit; the Mōri at the north foot |
| Ōtani | Yamanaka | Shiramine 2025: "at Nangū" / "below Nangū" in Tōdō papers, so Ōtani near 青野ヶ原, east of the frame, with Kobayakawa near him (`forces-shiramine-otani-nangu-2025.txt`) |
| The night march | Ōgaki → Noguchi → the 牧田路 → Sekigahara (NS) | The same road; Takahashi has it round the south of Nangū by the "牧田の抜け道" in heavy rain, then across the Fujikawa to Yamanaka by about 04:00 |

On the map, the two placements differ by 1–2 km, all inside the
recommended view (§ 13). Points for the revisionist placement:

- Jigaimine: [136.45442, 35.35779], 142 m, the knoll south of the Nakasendō at
  Fujishita; fair.
- Tamajō: [136.43598, 35.36269], 307 m; sure.
- The hill on the east bank of the Fujikawa: the terrace edge at the barrier,
  [136.4585, 35.3590], 124 m; guess.

Jigaimine (自害峯, "the self-killing peak") is the knoll where Prince Ōtomo's
head is said to be buried, after the Jinshin war of 672. It is marked by
three cedars (`topo-sekigahara1600-map-c.pdf`, stop 15, between the Fujikawa
crossing and the Wakamiya shrine at Fujishita). Its position is placed from
that map onto the grid's knoll top, so it is fair.

## 2. Hills, passes and the roads out

Summits are the highest grid cell found near the named place **[modern:
gsi-dem]**. Where OSM or the 1891 sheet gives a height, it is added.

| Hill | Summit lon, lat | m | Note |
|---|---|---|---|
| 笹尾山 Sasaoyama | 136.45818, 35.37241 | 200 | A small hill at the foot of 相川山, covered in 1931 with short grass and pines. NS: "part of Sasao is called Maruyama" |
| 天満山 Tenmanyama (south) | 136.45468, 35.36377 | 199 | 1891 sheet: 198.1 |
| 北天満山 North Tenmanyama | 136.45673, 35.36674 | 196 | A lower northern top, across a saddle |
| Tenmanyama west knoll | 136.44983, 35.36337 | 175 | Above the Ōtani grave |
| 松尾山 Matsuoyama | 136.45433, 35.34695 | 292.5 | Wikipedia 292.9. Matsuo fort earthworks (Kobayakawa from 9/14). OSM's 393.95 (node 12169601359) is wrong |
| Matsuoyama NE knoll | 136.46412, 35.35064 | 168 | Candidate for the revisionist "knoll in front of Matsuo" (guess) |
| 平野 Hirano | 136.45843, 35.35527 | 125 | NS: the high ground at the NE foot of Matsuo, where the four stood |
| 自害峯 Jigaimine | 136.45442, 35.35779 | 142 | See § 1.3 |
| 玉城 Tamajō (城山) | 136.43598, 35.36269 | 307 | Town map c: 308. Castle earthworks. In the Taishō period an army powder magazine was built over the main bailey: a modern work (§ 12) |
| 岡山 Okayama (丸山) | 136.47053, 35.36953 | 165 | Kuroda and Takenaka |
| 陣場野 Jinbano | marker 136.46516, 35.36558 | 136 | Not a hill: a step on the fan, about 15 m above the station (122 m). The Hokkoku road climbs past it |
| 桃配山 Momokubariyama | 136.48808, 35.36418 | 125 | Marker step 105 m (Wikipedia 104 m). The NW end of Nangū's ridge, opposite 岩手山 across the Aikawa gap |
| 南宮山 Nangūsan | 136.50868, 35.34789 | 419.7 | OSM 419.0 (n11885376351); Wikipedia 419.02, second-order triangulation point 牧田村 |
| Mōri peak | 136.51757, 35.34699 | 402 | Wikipedia "404 m point" |
| 朝倉山 Asakurayama (Kikkawa spur) | 136.51242, 35.35963 | 253–257 | OSM 257 (n11881870725) |
| Ankokuji spur | foot at 136.52233, 35.35852 | 82 | The spur east of the shrine falls to Okagahana; no named top |
| 栗原山 Kuriharayama | 136.53258, 35.33817 | 225 | Chōsokabe |
| 象鼻山 Zōbisan | 136.53716, 35.32838 | 130 | OSM n12169330795. SE corner, outside the view |
| 野瀬山 Nosesan | 136.41307, 35.35212 | 391 | OSM n12169675772. West, on the Ōmi side |
| 相川山 / 岩手山 | the ridge north of the basin, 380–570 m at 136.45–136.46, 35.38 | — | The Ibuki range's south arm (NS) |
| 伊吹山 Ibukiyama | 136.40639, 35.41778 (Wikipedia) | 1,377 | 7 km NW of Sasaoyama, outside the grid. Draw only as a direction label at the north-west edge |

**The basin.** NS describes the plain as nearly square, about 2,000 m east to
west and 1,800 m north to south, sloping gently down from west to east
**[Meiji: NS image 0112]**. The grid agrees:

- 160 m at the foot of Sasaoyama;
- 136 m at Jinbano;
- 124 m at the barrier terrace;
- 122 m at the station, 107 m in the Fujikawa below the barrier;
- 87 m at Yamauchi's marker in Nogami;
- 62 m at Tarui.

**Passes and roads out** (from NS: "a crossroads of four ways and a choke
point"):

- **West, the Nakasendō to Imasu and Ōmi.** It runs up the Fujikawa crossing
  at Fujishita (river 107 m at 136.45743, 35.35846), then along the narrow
  valley of the 黒血川 past Yamanaka to Imasu. This valley is the "defile".
- **North-west, the Hokkoku road (北国脇往還).** It runs from the Hachiman
  shrine in the post town past Jinbano, Koseki and Tama, crosses the Fujikawa
  at 藤川, and goes on to Ōmi and Echizen. It is the Western army's retreat
  "down the 玉藤川 toward Ibuki" (内府公軍記).
- **East, the Nakasendō to Nogami and Tarui.** It goes through the gap
  between Momokubariyama and 岩手山, where the Aikawa leaves the basin.
- **South, the Ise road (牧田路, 伊勢街道).** It leaves the post town, passes
  south of 十九女池 and runs down the valley between Matsuoyama and Nangū to
  門前 and Makita. It is Shimazu's breakout road.

NS: "the mountain standing alone [Nangū] blocks one side; on either side of
it a narrow valley, the right the road to Ise, the left the Nakasendō to
Owari".

## 3. Water

From OSM (`topo-osm-water.json`; the course is today's, from the national
river data, 2006) and the 1893 description **[Meiji: NS image 0112]**.

| Stream | OSM | Course | 1600 |
|---|---|---|---|
| 藤古川 Fujikawa (関の藤川, 関之藤川) | relation 18897522; ways 58625206, 58629001, 58631734, 58632331, 764417921 … | 11 km. It rises on Ibuki (136.4130, 35.4073), runs south past Fujikawa village and Tama, between Yamanaka and Matsuo below the barrier's 10–12 m terrace cliff, and SE to join the 牧田川 near Makita (136.5012, 35.3307) | Attested (内府公軍記 "藤子川"; NS). The deep, steep valley at the barrier is natural. The **藤古川ダム** (way 634085465, [136.4526, 35.3640]) is a modern dam lake; leave it out and draw the stream |
| 黒血川 Kurochigawa | ways 58623242, 1152808351, 1152808352, 1485647013 | Down the Yamanaka valley (136.4485, 35.3583) to the Fujikawa (136.4590, 35.3524) | Attested (name from the Jinshin war of 672). The confluence was wet low ground (Nakai) |
| 梨木川 Nashinokigawa = NS's 寺谷川 Teradanigawa | ways 58626778, 58636142, 731831342/3 … | Between Tama and Koseki (136.4514, 35.3797), past 池寺池, between the post town and Matsuo, SE to the Fujikawa (136.4776, 35.3514) | Attested (NS: Konishi "faced the 寺谷川"; 朝野: Shimazu on the east bank of 梨木川, Konishi between the west bank and North Tenmanyama). Culverted in places today (OSM `tunnel=culvert`); draw it open |
| 相川 Aikawa | 14 ways, e.g. 58623887, 58624526 | From 相川山 north of Sasaoyama (136.4570, 35.3806), past the north of the station, east through the Momokubari gap to Tarui and the plain | Attested (NS) |
| 大栗毛川 | ways 58624992, 58629547 | A small stream from the north (136.4709, 35.3802) to 136.4738, 35.3659, east of Jinbano | Not checked on the 1891 sheet (guess) |
| 今須川 Imasugawa | ways 58623597 … | Imasu valley, SW corner | — |
| 牧田川 Makitagawa | 25 ways, e.g. 58624607, 58625023 | Along the south of Nangū, by Makita and Kurihara, to the plain. On the 1888 sheet it is a braided gravel bed with levees | Attested |
| 日守川, 平本川, 泥川, 境野川 | 58623471; 58637696; 58625274; 620207030 | Small streams off Nangū's north and east slopes | — |
| 杭瀬川 Kuisegawa | relation 17994823; 136.5793–136.6125 | East of the frame (the 9/14 skirmish) | Outside the view |

**Ponds:**

| Pond | OSM | 1600 |
|---|---|---|
| 十九女池 Tsuzuraike | way 561144349, [136.47771, 35.35933] | On the 1891 sheet; NS names it, and 朝野 puts Honda there at first. The 1891 pond is long (about 136.4775–136.4790, 35.358–35.363). Draw it (fair) |
| 池寺池 Ikederaike | way 430196219, [136.45446, 35.36753] | On the 1891 sheet and in NS ("west of Koike village"). Draw it (fair) |
| 薩摩池 Satsumaike | kg 6829, [136.45686, 35.36849] | A small pond on the 1891 sheet; its date is unknown (guess) |
| 藤古川ダム | way 634085465 | Modern dam lake. The 1891 sheet has two smaller ponds about there (136.447–136.452, 35.364–35.369). Leave it out |
| 宝有公園の池 (563291435), 桃配運動公園の池 (963579093), 大谷池 (1280424013), 明神湖 (relation 15791388) | | Modern park ponds and reservoirs. Leave them out |

In the basin the swale layer has only paddy and water, no marsh, in 1891.

## 4. Roads of 1600

| Road | Line | Source | 1600 |
|---|---|---|---|
| **中山道 Nakasendō** (東山道), west | Imasu (honjin site OSM n7617618992, [136.43522, 35.34857]) → up the Imasu and 黒血川 valleys → Yamanaka [136.444, 35.358] → Fujishita and the Fujikawa crossing [136.4574, 35.3585] → through the barrier site → the post town | OSM ways named 中山道: 34285552 (Yamanaka–Matsuo), 34313354, 810128777 (Imasu), 815785036, 815785038, 815785039, 815785044, 815785045, 113464857, 815790664, 307322914; hiking relation 10601310 (中山道 近江); 1891 sheet | Attested (the ancient 東山道; Fuwa barrier). The line is fair in the valleys, where there is no room for another; in the town it is today's street |
| **Nakasendō, east** | Post town [136.462–136.478, 35.360–35.365] → north of Momokubariyama [136.488, 35.366] → Nogami [136.498, 35.369] → the Tarui milestone mound [136.51175, 35.37079] → Tarui [136.527, 35.371] | OSM ways 819854066, 819854067, 113464164 (Momokubari); 1891/1888 sheets | Attested. Today's NR 21 runs parallel to the north (§ 12) |
| **北国脇往還 Hokkoku road** | Hachiman shrine in the post town [136.4768, 35.3643] → past Jinbano (the 1931 text puts Ieyasu's last camp "right of the Hokkoku road") → Koseki [136.457, 35.3695] → Tama [136.440, 35.376] → 藤川 [136.430, 35.381] → Ōmi | OSM alt_name 北国脇往還 on ways 45171447, 562935638, 45171442 (now NR 365); 1891 sheet; NS ("from in front of the shrine it branches off NW") | Attested. Nakai's second barrier (小関) stood on it at Koseki |
| **伊勢街道 Ise road** (牧田路, 勢州街道) | Post town → south of 十九女池 → down the valley to 烏頭坂 [136.4812, 35.3512] → 門前 [136.484, 35.347] → Makita [136.488, 35.342] → 勝地峠 [136.4701, 35.3036] → Ise | NS; Nakai (小字「伊勢街道」 at the barrier's east limit); the town and prefecture's Shimazu retreat sites; 1891 sheet. Today NR 365 and pref. road 56 (南濃関ヶ原線) follow it down the valley (NR 365 from [136.4676, 35.3619] to [136.4951, 35.3350]) | Attested as a route. The line in the valley is fair. Nakai also argues for an older "伊勢道" that crossed the Fujikawa below the barrier and ran down the terrace edge |
| **Night march of the West** | Ōgaki → 野口 → along the south foot of Nangū (Kurihara, the 牧田川) → Makita → up the Ise road → the post town (NS: "from Ōgaki by Noguchi to the 牧田路") | NS image 0111; Takahashi ("牧田の抜け道") | The route is attested; the line is a guess south and east of Makita (outside the view). Inside the view, draw it on the Ise road |
| Tracks between villages | e.g. Sekigahara–Matsuo–Fujishita, Koseki–Tenmanyama foot, Nogami–Miyashiro | 1891 sheet | Guess for 1600 |

There are old maps of the road but none open: the 1806 中山道分間延絵図
(not online) and the Edo battle maps (Shiramine's families A and B, in
`chron-shiramine-fujinzu-2013.txt`). The 1891 sheet is the oldest
measured map used here.

## 5. The Fuwa barrier site (不破関跡)

- **Where**: Wikidata Q10868912, [136.45846, 35.35897]. The museum (不破関資料館)
  is at OSM n1420976313, [136.45806, 35.35954], and the east-gate board at
  n7619056086, [136.46037, 35.35967]. Height 124 m on the terrace, 107 m in
  the river below.
- **What it was**: one of the three ancient barriers (三関) of the Ritsuryō
  state, set up after the Jinshin war (672) and abandoned in 789. It was
  excavated in 1974–77 **[modern: Nakai 2026, citing 岐阜県 1978]**:
  - a trapezoid of about 12.4 ha;
  - on the west, the Fujikawa terrace cliff, 10–12 m high;
  - on the north, an earth rampart 460.5 m long;
  - on the east, 432.2 m, partly rampart;
  - on the south, 112.5 m;
  - an office compound with a mud wall;
  - two watchtower sites, one where the road crosses the Fujikawa terrace,
    one at the NE corner of the north rampart.
- **In 1600**: earthworks and a shrine only. The north and east ramparts
  were low banks under fields, and Matsuo village stood on the site (1891
  sheet). The 関明神 shrine and its wood stood there (朝野: behind Fukushima;
  NS: "SW of 柴井 is the 関明神 shrine; behind it, across the Fujikawa, the
  Hirano high ground").
- **For the map**:
  - a `monument` point "Fuwa barrier site";
  - the terrace cliff is in the relief already;
  - the ramparts are too small for the grid (1–2 m). Leave them out, or draw
    them as an `earthwork` line along the north (sure) and east (fair) limits
    if wanted.
- **小関 (the second barrier)**: earthworks on the Hokkoku road at Koseki, by
  the Tenmanyama foot and the 梨の木川. A 2025 excavation confirmed a rampart
  **[modern: Nakai 2026]**. Too small to draw.

## 6. Villages and buildings of 1600

**The post stations postdate the battle.** The Nakasendō post stations
(Sekigahara, Imasu, Tarui) were set up in 1601–02 (Wikipedia, 関ヶ原宿). In
1843 Sekigahara-juku had 269 houses and 1,389 people. In 1600 these places were
villages on the road, smaller than the 1891 outlines.

Village cores read from the 1:20,000 sheets of 1888–1909 (`omi-2man`,
`chukyo-2man`), with a 0.005° grid drawn over them **[Meiji]**. The 1600
village is the core of each, smaller (guess):

| Village | Core | 1891 outline | Note |
|---|---|---|---|
| 関ケ原 Sekigahara (関原村) | [136.4700, 35.3625] | A street village 1.5 km long on the Nakasendō, 136.462–136.478, with the Hachiman shrine and the Hokkoku road fork at its middle | The station of 1883 is at its north edge. Draw a `village` area about 800 m along the road (guess) |
| 小関 Koseki | [136.4570, 35.3695] | On the Hokkoku road, 136.453–136.460, 35.367–35.371 | 内府公軍記: the West camped south of 小関村 |
| 小池 Koike | — (not on the 1891 sheet as a village) | — | NS: Shimazu at Koike village, 1.5 chō right of Ishida, SE of Koseki. The marker at [136.4592, 35.3671] is the best place for it (guess) |
| 玉 Tama | [136.4400, 35.3760] | On the Hokkoku road | — |
| 藤下 Fujishita | [136.4550, 35.3585] | West bank of the Fujikawa, on the Nakasendō | Revisionist Ishida and Ukita placements |
| 松尾 Matsuo | [136.4610, 35.3595] | On the barrier site, east bank | — |
| 山中 Yamanaka | [136.4440, 35.3580] | On the Nakasendō in the 黒血川 valley, 136.440–136.448 | — |
| 今須 Imasu | [136.4352, 35.3486] | — | Post town from 1602 |
| 野上 Nogami | [136.4980, 35.3690] | On the Nakasendō east of Momokubari | Guess |
| 伊吹 Ibuki | [136.4875, 35.3740] | North of the Nakasendō, 136.483–136.492 | — |
| 垂井 Tarui | [136.5270, 35.3710] | A town on the Nakasendō | The honjin site is at OSM n7659482569 |
| 宮代 Miyashiro | [136.5270, 35.3620] | The shrine village of Nangū Taisha | — |
| 栗原 Kurihara | [136.5430, 35.3395] | — | Chōsokabe |
| 門前 Monzen | [136.4840, 35.3470] | The first hamlet of Makita on the Ise road | — |
| 牧田 Makita | [136.4880, 35.3420] | On the Ise road, 136.486–136.491, 35.340–35.344 | Shimazu retreat |

There is no "Tamagawa" village in the valley; the village is 玉 (Tama).

**Temples and shrines:**

- 南宮大社 (burnt 1600, rebuilt 1642).
- The Hachiman shrine (若宮八幡) at the middle of the post town, OSM
  n6050290391, [136.47680, 35.36429]. NS names it.
- The 関明神 at the barrier.
- The Wakamiya Hachiman of Fujishita and of Yamanaka (town map c).
- 琳光寺 at Makita, with Chōjuin Moriatsu's grave (kg 6859, [136.49298, 35.34064]).

Draw them as `church` points (the kind for a place of worship) or leave them
out. Only Nangū Taisha and the Hachiman shrine matter for the story.

**Castles:**

- Matsuo fort (Matsuoyama): Kobayakawa from 9/14, after expelling 伊藤盛正.
- 菩提山城 (Takenaka's), [136.48314, 35.39280], 2.5 km N of the view.
- Tamajō, see § 2.
- Ōgaki castle, 12 km E, out of the frame.

**Meiji map reading:**

- West sheet, 関ケ原 1891: the basin floor carries field symbols, with tree
  symbols scattered on the fan between the post town and Matsuoyama. The
  railway (1883–84) is already there.
- East sheets: the Tarui–Miyashiro plain, the braided 牧田川 with levees, and
  the steep, heavily hachured Nangū massif.
- The aerial photographs of 1961–69 (`ort_old10`) show the same village
  outlines, with the Meishin and the Shinkansen new on the south of the town
  and the hills wooded.

## 7. Ground cover in 1600

**Paddy.** The GSI lowland layer reads the Meiji maps for paddy. It was
sampled every 0.0005° (`topo-tiles/swale/15`). Paddy share:

- the basin, 136.455–136.495, 35.355–35.372: about **26 %**;
- its north half (Koseki, the 決戦地, the Aikawa): about **38 %**;
- its south half (Tenmanyama foot, the station, Matsuo): about **16 %**;
- the Tarui plain, with hill edges: about **35 %**;
- the Yamanaka valley: about **11 %**.

The paddies lie in the stream bottoms:

- the Aikawa strip north of the post town;
- round Koseki and below Sasaoyama;
- along the Fujikawa and 黒血川;
- the Tarui and Makita plains.

The fan in the middle of the basin was dry fields (the white of the layer)
**[Meiji: GSI 明治期の低湿地]**.

At the markers: Shima Sakon, the 決戦地, Hosokawa, the Hiratsuka stele and
the Kobayakawa board at Matsuo's foot are on 1891 paddy. Ieyasu's last
camp, Shimazu, Konishi, Ukita and the 開戦地 are on dry ground.

In 1600 the paddy was probably not larger. Edo-period land clearance mostly
added paddy, so the 1891 extent is an upper bound (guess).

**State on 21 October.** The 9th month of the lunar calendar is the rice
harvest. By 15/9 most paddies were probably harvested and drained, with
stubble and drying racks, and some late fields still standing (guess; no
source fetched for Mino in 1600). It rained in the night and the morning was
foggy (内府公軍記). So the paddy bottoms were wet and soft, and the dry fields
muddy.

**Dry fields.** On the fan, upland crops: millet, soy, buckwheat,
vegetables. The 1891 sheet's symbols include mulberry, but sericulture
there is mostly Meiji (guess). In October summer crops were harvested and
winter barley or wheat was being sown, so the ground was **ploughland** or
**stubble** (guess).

**Hills.** The hills near villages in early modern Japan were mostly cut for
fodder, green manure and fuel: grass, brush and coppice, with pine. 1931 is
the earliest description of the site that was fetched:

- Sasaoyama: short grass with pines;
- Momokubari: grass with young cedar and cypress.

The 1960s photographs show the hills wooded. So, as a guess:

- grass and brush with scattered pine on the low hills round the basin
  (Sasaoyama, Tenmanyama, Okayama, Momokubari, Jinbano and the fan edges);
- **woods** on the high ground: Matsuoyama above ~200 m, Nangū above
  ~200 m, 相川山, 岩手山, the Ibuki slopes.

**Villages and gardens.** Each village had house plots with gardens and
trees: `gardens` round the cores.

### Mapping to GROUND_KINDS

`site/lists.js` has no paddy kind. Proposal:

| 1600 cover | Kind | Why |
|---|---|---|
| Harvested paddy (most) | `stubble` | Rice stubble, drained, soft after rain |
| Unharvested or wet paddy along the streams | `flooded` or `marsh` | If the map wants to show the bottoms as heavy going |
| Dry fields on the fan | `ploughland` (or `winter-grain` where sown) | Autumn tillage |
| Low hills, cut over | `heath` | Grass and brush with scattered pine; the nearest kind to 草山 |
| High hills | `woods` | |
| Village cores | `gardens` | House plots |
| Camps of the night (Western army at Yamanaka/Sekigahara; Eastern army at Akasaka, off map) | `camp` | Only if drawn |
| Ponds | `pond` | Tsuzuraike, Ikederaike, Satsumaike |

A new kind `paddy` (harvested rice paddy, soft, drying racks) would be
truer than `stubble`. Adding it is the main agent's call.

## 8. The battle ground, in short

- **The opening** (traditional): the gap between Tenmanyama and the barrier
  terrace, 124–145 m. Fukushima and Ii came from the east along the
  Nakasendō and south of it; Ukita stood at the foot of Tenmanyama.
- **The 決戦地**: the gentle slope below Sasaoyama, 150–165 m, partly paddy
  in 1891, between the Aikawa head and the Hokkoku road.
- **The Fujikawa line**: the terrace cliff and the deep valley between Yamanaka
  and Matsuo. Ōtani's front stood behind it.
- **Hirano and Matsuo's foot**: the four and the Kobayakawa descent. Gentle
  ground from 125 m down to the barrier.
- **The Ise road valley**: Shimazu's breakout ran from Koike past Ieyasu's
  camp, south by 十九女池 and down to 烏頭坂 and Makita, about 5–6 km.

## 9. The Shimazu retreat and the edges of the frame

Places on the retreat, from the prefecture's 島津の退き口 pages **[modern;
positions sure, the events tradition]**:

| Place | lon, lat | In view? |
|---|---|---|
| 烏頭坂, Toyohisa stele (kg 6780, address 上石津町牧田741) | 136.48121, 35.35117, 92 m | Yes. On the Ise road where it drops towards 門前, 500 m N of the hamlet (fair) |
| 琳光寺, Chōjuin's grave (kg 6859) | 136.49298, 35.34064 | Yes |
| 勝地峠, Katchi pass (kg 6864) | 136.47010, 35.30356 | No, 2.7 km S of the view |
| 島津塚 (kg 6886), 瑠璃光寺 (kg 6855), 白拍子谷 (kg 6861) | 136.464, 35.270–35.275 | No, 6 km S |

The question was whether the frame should move or grow:

- **Chōsokabe at Kurihara** [136.53888, 35.33547] is 100 m inside the
  proposed east edge (136.540). Grow the frame east to 136.545.
- **Ikeda and Asano near Tarui** [136.52303, 35.36846], [136.51170, 35.37076]
  are inside.
- **Makita** [136.488, 35.342] and 烏頭坂 are inside. The south edge
  35.331 cuts close to the 牧田川. Grow it to 35.328, to show the river and
  the Kurihara foot.
- The retreat beyond Makita (Katchi pass and on) is outside. Show it with an
  arrow at the south edge, not by growing the frame.
- **Tamajō** [136.43598, 35.36269] is inside (west edge 136.430). Move the
  edge to 136.428 for margin.
- Revisionist Ōtani near 青野ヶ原 (about 136.55–136.57, 35.38–35.39) is
  outside. Show it with a note only.

## 10. Wikidata and Commons checks

- Wikidata (`topo-wikidata-sites.json`): 玉城 Q118187932 [136.436, 35.36272];
  不破関 Q10868912 [136.45846, 35.35897]; Matsuoyama Q11529615; Nangūsan
  Q27972356. There are no items for the individual markers.
- Commons (`topo-commons-positions.json`): 23 photographs of the markers; five
  are geotagged. Their positions agree with the prefecture pages within 50 m:
  - Ishida: 136.45853, 35.37204 and 136.45973, 35.37139;
  - Ii: 136.46823, 35.36376;
  - Ieyasu's last camp: 136.46515, 35.36554.

## 11. Licence and attribution

- **GSI tiles** (elevation tiles DEM5A/5B/10B, aerial photographs ort_old10,
  明治期の低湿地): GSI's terms (revised 令和7年11月20日) put them under the Public
  Data License 1.0. The tile list puts elevation and photograph tiles in
  category 2, "使用には出典の記載のみで利用可能": no application is needed, only
  the attribution.
  - **Attribution**: 「出典：国土地理院ウェブサイト（https://maps.gsi.go.jp/development/ichiran.html）」.
  - **For the edited grid**: 「地理院タイル（標高タイル（基盤地図情報数値標高モデル））を加工して作成」.
  - **In English**: "Elevation: GSI tiles (DEM5A/5B/10B), Geospatial
    Information Authority of Japan, processed by the author".
  - Do not present the result as made by GSI.
  - The DEM5A text tiles go to z15; GSI stopped updating the text-format
    tiles in October 2024.
  - (`topo-gsi-terms.txt`, `topo-gsi-tile-list.txt`)
- **Standard map tiles (std)**: category 1 (basic survey output). Not used.
- **今昔マップ on the web** (谷謙二, Saitama University):
  - The text 「今昔マップ on the web」 must be shown wherever the tiles are
    shown, and publishers are asked to contact the author.
  - The underlying sheets are 陸地測量部 surveys of 1888–1909, out of
    copyright.
  - They were used here only to read, not to display. If the site shows
    them, show the notice.
- **OpenStreetMap**: ODbL, "© OpenStreetMap contributors".
- **Wikimedia Commons photographs**: CC BY-SA 3.0 / GFDL. Positions only were
  used, no images.
- **Prefecture and town pages and maps**: positions read from them only.

## 12. Modern works to leave out of the relief

From `topo-osm-modern.json` (the relief frame 136.405–136.565, 35.31–35.40),
with dates from Wikipedia.

| Work | OSM | Note |
|---|---|---|
| Tōkaidō Main Line (Sekigahara station opened 1 May 1883) | 58 ways, e.g. 41703860, 41704084, 41704101, 283588490; 新垂井線 41 ways, e.g. 41704068, 41704093, 283588487 | Cuttings and embankments along the north of the town (station at [136.470, 35.364]) and through the Momokubari gap; the 新垂井線 loop runs north, by Iwate (35.39) |
| Tōkaidō Shinkansen (1 October 1964) | 248 ways, e.g. 307322901, 525739448; bridge over the Fujikawa 608995823/4, embankment 608995818, 608995832 at 35.3564 | Embankment and viaducts across the south of the basin, 300 m south of the barrier and the Fukushima and Tōdō markers. **Restore the ground under it** |
| Meishin Expressway (opened 1963–65) and the Sekigahara IC (12 April 1964) | E1, 31 ways, e.g. 172506163, 172506165; 29 more motorway ways, e.g. 113462612; IC nodes 1286438179, 1834055347 | Cuttings and banks along the Ise road valley and Nangū's north foot. The IC loops at [136.470–136.477, 35.353–35.355] sit on the Ise road |
| NR 21 and the 関ヶ原バイパス | 30 + 30 ways, e.g. 35470079, 113463000, 283588499 | Embankments east of the town |
| NR 365 | 42 ways, e.g. 34040049, 45171443 | Mostly on the old Hokkoku and Ise roads; widened, with small cuts |
| Pref. roads 53, 56, 229 etc. | see `topo-osm-modern.json` | Minor cuts |
| Ibuki Driveway | 3 ways | North edge, hill cuts |
| 藤古川ダム | way 634085465 | Modern dam lake; draw the stream |
| Limestone quarry, 大阪砕石工業所 大垣工場 | way 1280424014, [136.519, 35.342] | On Nangū's east flank, below the Mōri peak. The grid shows today's cut slopes: **exclude** and smooth across |
| 関ヶ原CC golf course | way 61930488, [136.472, 35.344] | Levelled ground between Matsuoyama and Nangū, beside the Ise road |
| Tamajō powder magazine (Taishō) | (in the town map; banks 火薬倉庫用土塁) | Earth banks on and round the castle hill |
| Industrial sites | THK 1446708969 [136.470, 35.365] (beside Jinbano); 関ケ原（製） 562935639; Tarui factories 1180370272, 1198047645, 1215507559, 1215507562, 1370530433, 1370530435, 1370559305, 1370559325; ユニチカ 689056970; 柏原 1373369861 etc. | Levelled platforms |
| Housing estates | 1178584596–1178584603 [136.483–136.486, 35.345–35.349] (above 門前); 1178570759, 1178570781, 1178577791 (south) | Hill cuts near the Ise road |
| Memorial museum (岐阜関ケ原古戦場記念館, opened 21 October 2020) | not in OSM; address 関ケ原894-55, GSI geocode [136.46556, 35.36709] | Beside Jinbano |
| 関ケ原ウォーランド (concrete statues) | way 562241668, [136.452, 35.369] | Below North Tenmanyama |
| Parks and sports grounds | 桃配運動公園 563566415 (on Momokubari's foot), 陣場野公園 561230241, 小池公園 634082849, 十九女池公園 561152057, 朝倉運動公園 547820068, school grounds (19), car parks (34) | Levelled |
| Embankments | 820080493, 820259809 (Tarui) | |

## 13. The view

**Recommended view: centre [136.4865, 35.3570], size [10.6, 6.4] km**
(west 136.428, east 136.545, south 35.328, north 35.386).

That is the given frame (136.430–136.540, 35.331–35.385) grown by 0.5 km east
and 0.3 km south. The view holds:

- the West at Tamajō and Yamanaka;
- Sasaoyama and Okayama;
- Matsuoyama and Hirano;
- the whole of Nangū with Kikkawa, Ankokuji, Natsuka and Chōsokabe;
- Ikeda, Asano and Tarui;
- the Ise road to Makita.

North of 35.386 there is nothing of the battle in the frame (Bodaisan castle
lies 0.7 km beyond).

- **The fight**: zoom to **[136.4600, 35.3630], 3.0 × 2.4 km**
  (136.443–136.477, 35.352–35.374). That holds Sasaoyama, Tenmanyama,
  Yamanaka, Hirano, the barrier, Jinbano and the post town.
- **Relief margin**: **136.405–136.570, 35.312–35.402**, 15.0 × 10.0 km. It
  lies inside the main agent's grid (136.375–136.595, 35.295–35.415), with
  Ibukiyama's lower slopes at the NW corner. Ibukiyama itself is outside;
  label its direction.

Features to draw:

| Feature | Kind | Source | Attested / estimate |
|---|---|---|---|
| Nakasendō, Imasu–Tarui | road | OSM ways listed in § 4; 1891 sheet | Attested route; line fair |
| Hokkoku road, post town–Tama–藤川 | road | OSM 45171447 etc.; NS | Attested; fair |
| Ise road, post town–Makita | road | NS; Nakai; NR 365 / pref. road 56 | Attested; fair in the valley |
| Village tracks | track | 1891 sheet | Estimate |
| Fujikawa | river | OSM relation 18897522 | Attested; course modern (fair) |
| 黒血川, 梨木川 (寺谷川), 相川, 大栗毛川, 牧田川, 日守川 | stream | OSM (§ 3) | Attested (NS); course modern |
| 十九女池, 池寺池, 薩摩池 | water | OSM 561144349, 430196219; kg 6829 | 1891 sheet; fair |
| Villages (§ 6) | village | 1891/1888 sheets | Estimate (cores of 1891, made smaller) |
| Fuwa barrier site | monument (+ optional earthwork, N and E ramparts) | Nakai; Wikidata | Attested |
| Matsuo fort | castle | kg 6715; Wikipedia | Attested |
| Tamajō | castle | Wikidata; Wikipedia | Attested as a castle; its use in 1600 is revisionist |
| Nangū Taisha | church | OSM w838553678 | Attested (burnt 1600) |
| Hachiman shrine, post town | church | OSM n6050290391; NS | Fair |
| Sasaoyama, Tenmanyama, North Tenmanyama, Matsuoyama, Nangūsan, Momokubariyama, Okayama, Asakurayama, Kuriharayama, Jigaimine, Hirano | hill (label) | grid; § 2 | Measured |
| Jinbano | hill (label) or sector | 1931 text | Fair |
| East and West head mounds, 決戦地, 開戦地, Ōtani grave, Toyohisa stele | monument | § 1 | Modern markers; draw only if the map shows memorials |
| Camp-site markers (§ 1) | (not drawn as terrain) | § 1 | They place units, see `forces.md` |
| Ibukiyama direction | hill (label at the NW edge) | Wikipedia | — |
| Tarui milestone mound | monument | OSM n7657875940 | Edo (after 1604): leave out, or label as Asano's place |

## 14. Proposed relief and ground

```yaml
relief:
  base_smoothing_m: 30     # keeps the Fujikawa terrace cliff (10-12 m) and Sasaoyama's knoll; drops embankments narrower than the Shinkansen's after exclusion
  exaggeration: 1.5        # 60 m of basin relief and 300-400 m hills read at 1.5; 2 makes Nangū alpine
  contour_interval_m: 10   # basin 100-160 m, hills to 420 m; 5 m crowds the Nangū slopes
  resolution_m: 10
  margin: [136.405, 35.312, 136.570, 35.402]
  elevation:
    grid: research/downloads/gsi-dem.json
    source: GSI elevation tiles DEM5A/5B/10B (地理院タイル), processed
  exclude:                 # § 12: smooth across each
    - Shinkansen embankment and viaducts (OSM railway highspeed, 248 ways)
    - Meishin cuttings and banks and the Sekigahara IC loops
    - Tōkaidō line and 新垂井線 cuttings and embankments
    - NR 21 bypass embankments
    - 藤古川ダム (way 634085465)
    - limestone quarry on Nangū (way 1280424014)
    - 関ヶ原CC golf course (way 61930488)
    - industrial platforms and housing estates (§ 12)
    - Tamajō powder-magazine banks
  landforms:
    - hill: Sasaoyama [136.45818, 35.37241]
    - hill: Tenmanyama [136.45468, 35.36377]
    - hill: North Tenmanyama [136.45673, 35.36674]
    - hill: Matsuoyama [136.45433, 35.34695]
    - hill: Nangūsan [136.50868, 35.34789]
    - hill: Momokubariyama [136.48808, 35.36418]
    - hill: Okayama (Maruyama) [136.47053, 35.36953]
    - hill: Tamajō [136.43598, 35.36269]
    - hill: Jigaimine [136.45442, 35.35779]
    - hill: Hirano [136.45843, 35.35527]
    - bank: Fujikawa terrace cliff below the barrier, [136.4570, 35.3620] → [136.4590, 35.3540] (in the grid already; label only)
    - valley: Fujikawa / 黒血川 defile, Yamanaka [136.444, 35.358]
ground:
  default: heath             # cut-over hills round the basin (guess)
  areas:
    - stubble (paddy, harvested): stream bottoms, the Aikawa strip and round Koseki and below Sasaoyama, the Fujikawa and 黒血川 bottoms, the Tarui and Makita plains, after the 1891 swale layer (fair as extent, guess as state)
    - ploughland: the fan between Tenmanyama, the post town, Jinbano and Matsuo's foot, and the Nogami terrace (fair as extent, guess as state)
    - woods: Matsuoyama, Nangū, 相川山, 岩手山 and the Ibuki slopes above ~200 m (guess)
    - gardens: village cores (§ 6)
    - pond: 十九女池, 池寺池, 薩摩池
```

## Estimates (every figure here that is not a measurement)

| Item | Value | Basis | Trust |
|---|---|---|---|
| Village cores | § 6 | 1891/1888 sheets read on a 0.005° grid | fair (guess for Nogami) |
| Village size in 1600 | smaller than 1891 | post stations from 1601–02 | guess |
| Koike village | at the Shimazu marker | NS; no 1891 village | guess |
| Paddy extent | 1891 swale layer (basin 26 %) | GSI | fair as an upper bound |
| Paddy state on 21 Oct | mostly harvested, wet after rain | lunar 9th month; 内府公軍記 rain and fog | guess |
| Hill cover | grass and brush below ~200 m, woods above | 1931 text, 1960s photographs, general Edo practice | guess |
| Jigaimine | [136.45442, 35.35779] | town map c onto the grid | fair |
| Kobayakawa forward knoll | [136.46412, 35.35064] | grid; Shiramine's "knoll in front of Matsuo" | guess |
| Revisionist Ōtani hill | [136.4585, 35.3590] | Takahashi; grid | guess |
| Kutsuki, Ogawa, Akaza | on Hirano beside Wakisaka | NS | fair |
| Gamō, Toda | beside Shima; S of Hiratsuka | NS | fair |
| Terasawa, Oda, Furuta, Arima, 寄合衆 | between Ii's marker and Momokubari | NS, 朝野 | guess |
| Katō, Tsutsui, Ikoma, Kanamori | in the line Tanaka–Hosokawa–Okayama | NS | guess |
| Ise road line | NR 365 / pref. road 56 in the valley | NS; Nakai; 1891 sheet | fair |
| Night-march line outside the view | south foot of Nangū | NS | guess |
| 烏頭坂 | [136.48121, 35.35117] | prefecture page; on the Ise road N of 門前 | fair |

## Uncertainties, in short

- **Where the West stood**: the traditional crescent (markers) or the
  revisionist Yamanaka/Tamajō placement. Both fit in the view, 1–2 km apart.
  The map has to choose (see `forces.md` § 8). This note gives points for
  both.
- **The markers** are of 1935 on; Ieyasu's last-camp mound is of 1841. Their
  layout follows the 1893 General Staff map, which Shiramine calls a Meiji
  construction.
- **Kobayakawa**: summit or foot. Mōri: summit/404 m peak or north foot.
- **Ground cover**: the paddy extent is from 1891, and its state on the day
  is a guess. No source fetched describes the fields in 1600.
- **Courses of streams** are today's, from the national river data; the
  Fujikawa and 黒血川 are fixed in their valleys, but the 梨木川 and 相川 on the
  fan may have moved by tens of metres.
- **Gamō's marker**: it exists (photograph), but its position was not found.
  No markers were found for Kutsuki, Ogawa, Akaza, Toda, Katō, Tsutsui, Ikoma,
  Terasawa, Oda, Furuta, Kanamori or Arima.
- **Not online**: the 1806 中山道分間延絵図 and the 1887 迅速測図, which would
  show the roads and villages nearer to 1600.
