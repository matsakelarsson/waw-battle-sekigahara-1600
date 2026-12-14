# Sekigahara: the forces, for drawing units

Battle of Sekigahara, Keichō 5, 9th month, 15th day (21 October 1600,
Gregorian). Japanese names are family name first.

Marks:
- **[contemporary: …]** is a letter, list, register or report of 1600 to
  c. 1610. Almost all of them were read in a modern edition or quotation,
  and the place where the text was read is given ("read in Shiramine
  2025, p. 44").
- **[Edo: …]** is a later compilation, such as the 黒田家譜 (Kuroda
  kafu, 1687/88), 関原軍記大成 (Sekigahara gunki taisei, 1713) or 朝野舊聞裒藁
  (Chōya kyūbun hōkō, compiled 1830s–40s). These were read only as
  reported by Japanese Wikipedia (`wpja-haichi.txt`) or by Shiramine.
- **[Meiji: 日本戦史 関原役, 1893]** is the General Staff history (NS
  below). It is cited by the image number of the NDL scan (one image is
  two printed pages) and, for the appendix, by printed page.
- **[modern: author, work, page]** is a modern view.
- **[inferred]** is my own reasoning or arithmetic, and says how it was
  done.

Translations from Japanese marked "my translation" are mine. Times are
the sources' (Japanese hours turned into clock times by NS or by the
modern writer); `notes/chronology.md` owns the timeline.

Texts and editions (all in `downloads/`):
- **NS**: 参謀本部編『日本戦史 関原役』, first edition 1893. NDL holds the 1911
  third printing.
  - Main volume: `chron-nihonsenshi-honpen.txt`, the NDL Lab OCR, in
    "=== image NNNN" blocks (shared with `fetch.d/chronology.sh`). The
    battle (第五篇 第二章) is images 0112–0121. Appendix 附記 第一章 兵器 is
    images 0200–0202, 第二章 0203–0204, and 第三章 兵数 0204–0208 (pp. 385–393).
  - The troop tables OCR badly, so they were read from the page images
    `forces-ns-771074-0206.jpg`, `-0207.jpg` and `-0208.jpg`.
  - Tables-and-maps volume: `forces-nihonsenshi-fuhyo.txt`. The legend of
    the battle map 關原本戰之圖 was read from `forces-ns-771071-0029.jpg`.
- **Shiramine Jun** (白峰旬), papers in the Beppu University repository
  (PDF, with pdftotext text beside each):
  - "関ヶ原の戦いにおける諸将の軍役人数（兵力数）についての予察的考察", 国史纂集 27 (2025):
    `forces-shiramine-heiryoku-2025.*`. This is the key paper on
    strengths. It sets each commander's Toyotomi levies beside two lists
    of 1600 (below) and the koku-based figure (his "F値" = 300 men per
    10,000 koku, the NS rule).
  - "豊臣秀家（宇喜多秀家）の関ヶ原本戦", 国史纂集 28 (2026): `chron-shiramine-ukita.*`.
  - "大谷吉継の南宮山下布陣説について", 国史纂集 27 (2025): `forces-shiramine-otani-nangu-2025.*`.
  - "『関原首帳（福嶋家）』について", 史学論叢 46 (2016): `forces-shiramine-kubicho-2016.*`.
  - "関ヶ原の戦いの陣立書（「大関家文書」）について", 史学論叢 52 (2022):
    `forces-shiramine-jindatesho-2022.*`.
  - "関ヶ原の戦いの布陣図について" (2013): `chron-shiramine-fujinzu-2013.*`.
  - The revised deployment at Yamanaka (2016): `chron-shiramine-yamanaka-2016.*`.
  - The "warning shot" (2013, two parts): `chron-shiramine-toideppo-1/2.*`.
  - The Jesuit reports (two parts): `chron-shiramine-jesuit-1/2.*`. Part
    2 is 史学論叢 45 (2015).
- **The two contemporary strength lists**, both read in Shiramine 2025:
  - 「（慶長5年）8月21日付福島正則覚書」 (the "Fukushima memorandum" below; 岡文書,
    printed in 藤堂高虎関係資料集・補遺, 2011). It gives the strengths of the
    eastern daimyo gathered at Kiyosu and Gifu. Shiramine also prints
    its figures beside the Ōzeki order of battle (2022, table 1,
    column V).
  - 「備口人数」 (Sanada Treasure Museum, printed in 長浜城歴史博物館『石田三成と西軍の関ヶ原合戦』
    2016, pp. 118–119). This is the West's own list of commands and
    strengths of early 8th month 1600 (c. 5 September), sent by Ishida.
- **The Ōzeki order of battle** (大関家本 関ヶ原陣立書), probably issued at
  Akasaka on 9/14. Read in Shiramine 2022.
- **Murdoch**, *A History of Japan* II (1903), ch. XIV:
  `chron-murdoch-1903-v2.txt`, pp. 414–421. It follows NS closely.
- **US National Park Service**, "The Battle of Sekigahara":
  `chron-nps-battle-of-sekigahara.html`. It is cited only because it
  carries the popular figures.
- **Wikipedia**: Japanese "関ヶ原の戦い" (`wpja-sekigahara.txt`) and
  "関ヶ原本戦の配置" (`wpja-haichi.txt`, which tabulates the dispositions and
  strengths given by 黒田家譜, 関原軍記大成, 大垣藩地方雑記 and 朝野舊聞裒藁), and the
  person pages `wpja-*.txt`, `forces-wp-ja-*.json`. English "Battle of
  Sekigahara" (`wpen-Battle_of_Sekigahara.wikitext`) is used for
  Bryant's figures.

**Not fetched.** These books are not open online, so their views are
second-hand here (via Wikipedia or Shiramine) and marked so:
- Bryant, *Sekigahara 1600* (Osprey, 1995);
- Turnbull;
- Kasaya Kazuhiko (笠谷和比古) (*関ヶ原合戦*, 1994; *論争 関ヶ原合戦*, 2022);
- Watanabe Daimon (渡邊大門) (*関ヶ原合戦人名辞典*, 2021, and his web
  articles);
- 藤井治左衛門 ed. *関ヶ原合戦史料集* (1979);
- Shiramine's book *新解釈 関ヶ原合戦の真実* (2014);
- his paper "9月15日当日の実戦の状況について（その1）" (別府大学紀要 54, 2013),
  which is not in the repository as a PDF.

A pirated copy of Bryant on the Internet Archive was deliberately not
used. Shiramine's 2008 "re-examination" (`chron-shiramine-saikento-2008.pdf`)
is a scan without a text layer and was not read. The Edo compilations
(関原軍記大成, 黒田家譜, 朝野舊聞裒藁) were not fetched as texts. NS's own 附録文書 and
補伝 volumes (771072, 771073) are fetched by the chronology block, not
read here.

---

## 1. Army totals by source

### 1.1 Where the famous figures come from

| Figure | Where it comes from | Mark |
|---|---|---|
| East **74,000** (or 75,300) | NS appendix table "關ヶ原ニ出タル兵": total "凡七萬四千" of quota strengths (定員), against "汎称" (what old records commonly say) 75,300 (p. 390, image 0207). By my addition the column sums to 75,380; the 75,300 matches 関原軍記大成's "前後の兵数 75,030余" closely | [Meiji: NS p. 389–390] [inferred: sum] |
| East "about **70,000**" | NS narrative: the East marched "総計七萬許" (image 0114); Murdoch repeats it ("about" 70,000, p. 416) | [Meiji: NS image 0114] [modern: Murdoch p. 416] |
| East **88,888 / 89,000** | Bryant 1995, via `wpen-Battle_of_Sekigahara.wikitext` (infobox, strength2). Not seen. It matches NS's Sekigahara table plus NS's four commanders facing Nangū (Ikeda, Asano, Yamauchi, Arima Toyouji: 4,560 + 6,510 + 2,058 + 900), which comes to **89,408** by my addition | [modern: Bryant, via Wikipedia] [inferred] |
| West **82,000** | NS appendix table "關ヶ原ニ出タル兵" (West): "凡八萬二千" (pp. 391–393, image 0208). It includes Kobayakawa (15,675), the four, and the whole Nangū group. By my addition the column comes to 82,393 | [Meiji: NS p. 393] |
| West **79,000, "said to be 100,000"** | NS narrative: "七萬九千 號シテ十萬" (image 0114); Murdoch "79,000 in the Western host" (p. 416) | [Meiji] [modern: Murdoch] |
| West **81,890** | Bryant 1995, via Wikipedia (strength1). Close to NS's 82,000 | [modern: Bryant, via Wikipedia] |
| West **128,600** | 関原軍記大成 1713 ("上方の兵力"), via `wpja-haichi.txt` §関ヶ原軍記大成 西軍 | [Edo] |
| Both sides **140–150,000** | NS narrative: "東西兩軍總計十四五萬ノ大兵" (image 0115) | [Meiji] |
| **80,000 each** | NPS article (no source given) | [modern: NPS] |
| Kobayakawa **15,600** | NS quota: 522,500 koku × 3 per 100 koku = **15,675** (p. 392, image 0208). NS itself calls these quota figures, not real numbers. The NPS article's "15,600 men" is this figure rounded | [Meiji: NS p. 392] [inferred] |
| Kobayakawa **8,000** | The West's own list 備口人数 (early 8th month): 8,000. NS narrative: arrived at Kashiwabara with "八千ノ兵" (image 0100); Murdoch p. 415 | [contemporary: 備口人数, read in Shiramine 2025 table 2] [Meiji] |

What NS says about its own figures: they were computed at three men per
100 koku, the levy Ieyasu set for the Uesugi campaign (Shimazu Yoshihiro's
letter of 27 4th month 1600 to his brother, NS 附録文書 no. 19, quoted by
Shiramine 2025 n. 5 as "爰元ハ百石ニ三人役ニ被仰付"). NS says the real figures
cannot be known ("實額得テ知ル可ラス"), leaves the 實額 column of every table
blank, and adds a 汎称 column with the figures that old records commonly
give. The West, it says, was reckoned "by the East's rule" for want of
anything better (p. 390, image 0207 right: "西軍ノ兵額ハ未タ法數ト爲スヘキモノヲ得ス因テ姑ク東軍ノ例ニ依リテ算スレハ左ノ如シ")
**[Meiji: NS pp. 385–393]**. So the familiar figures, 74,000 and 82,000 and
Kobayakawa's 15,600, are arithmetic on koku, not counts.

### 1.2 Totals by source

| Source | East at Sekigahara | West at Sekigahara (Ishida's line) | Turned (Kobayakawa and the four) | Mōri group on Nangū and Kurihara | East facing Nangū | Mark |
|---|---|---|---|---|---|---|
| NS quota tables | c. 74,000 (incl. Ieyasu 30,000) | 36,468 (Ishida to Toda, Oda Nobutaka unknown) [inferred: sum] | 19,965 [inferred: sum] | 25,960 (Mōri 16,000 incl. Kikkawa, Chōsokabe 6,660, Natsuka 1,500, Ankokuji 1,800) [inferred: sum] | 26,000 quota (13,700 "old records") | [Meiji: NS pp. 388–393] |
| NS narrative | c. 70,000 | 79,000 in all, "said to be 100,000" | Kobayakawa 8,000 | — | — | [Meiji: NS images 0100, 0114] |
| Konoe Sakihisa, letter of 9/20 (hearsay from Ieyasu's camp) | Ieyasu's army "5万人ほど"; the van (Fukushima 1st, Hosokawa 2nd, Kanamori 3rd, Tanaka and the other Kamigata men) "4万計" (whether within the 50,000 is unclear) | "上方より出陣した兵数は5万計" | Kobayakawa turned "番ヒニ" | — | — | [contemporary: read in `wpja-sekigahara.txt` §一次史料による合戦当日の記録, via Shiramine] |
| 内府公軍記 (Ōta Gyūichi, original 1601) | — | — | Kobayakawa, Wakisaka, Kutsuki, Ogawa turn "in the middle of the fight" | Okagahana group (Mōri, Kikkawa, Chōsokabe, Ankokuji, Natsuka) "計2万", guns and bows in front | Ikeda and Asano | [contemporary (a chronicle of 1601, by the author of 信長公記), read in `wpja-sekigahara.txt` §二次史料による合戦当日の記録] |
| 1600 Jesuit annual letter, supplement | East 50,000 after Ieyasu joined the c. 30,000 already in Mino (so he brought c. 20,000, Shiramine's reading) | the bugyō gathered 80,000 in Mino | Kobayakawa "and three other lords" turned | Mōri's troops left the field without fighting; Hidemoto's force "about 12,000" in Mino in the 8th month | — | [contemporary: 十六・七世紀イエズス会日本報告集 I-3 pp. 306–310, read in `chron-shiramine-jesuit-2.txt`] |
| Ōzeki order of battle (9/14?) | van ("御先備") 26 sonae, "人数四万余人"; rear ("御跡備") 75,000 excluding the Tokugawa hatamoto | — | — | — | Tōtōmi and Suruga small lords 13,760 | [contemporary: read in Shiramine 2022 pp. 175–177] |
| 黒田家譜 (1687) | — | Shima Sakon 3,000+ | — | Nangū and Kurihara 23,800+ | Nangū guard 12,760 | [Edo, via `wpja-haichi.txt`] |
| 関原軍記大成 (1713) | 75,030 ("前後の兵数") | West 128,600 in all; Shima's group 6,000+ | — | — | 13,760 | [Edo, via `wpja-haichi.txt`] |
| 朝野舊聞裒藁 (as summarised there) | 75,300 | 108,700 | — | 23,800 (others 18,680; 20,000; 28,000; 30,000) | 13,700 | [Edo, via `wpja-haichi.txt` §兵数] |
| Murdoch 1903 | about 70,000; 60,000 engaged by noon | 79,000; perhaps 40,000 engaged | 8,000 | "more than 30,000" (the Ise division) | "at most 8,000" | [modern: Murdoch pp. 416–420] |
| Bryant 1995 | 88,888 | 81,890 (all West) | — | — | — | [modern: Bryant, via Wikipedia] |
| NPS | 80,000 | 80,000 | 15,600 | 28,000 "of the Mori clan" on Nangū | — | [modern: NPS] |

**Hidetada absent.** Tokugawa Hidetada's Nakasendō force, given as c.
38,000 by NS (p. 386–387), did not reach the field (Murdoch p. 420:
"the Nakasendo division (38,000) of the Tokugawa army, under Hidetada,
never came into action") **[Meiji] [modern]**. Shiramine notes that
Hidetada had never been given a levy of his own under Hideyoshi. Ieyasu's
largest Toyotomi levy was 30,000, so the troops with Hidetada came out of
the same pool as Ieyasu's own. In Shiramine's words, "家康が7～8万も動員することは不可能であった"
(it was impossible for Ieyasu to field 70–80,000, my translation)
**[modern: Shiramine 2025, pp. 44, 56]**.

### 1.3 Revisionist doubts

- **Shiramine** (2025): the round figures of the 1600 lists are targets
  (定員), not counts. For each commander there was a Toyotomi "default"
  levy, and it was also the most he could field: Ieyasu 30,000; Mōri
  Terumoto 30,000; Ukita 10,000; Kobayakawa 10,000; Konishi 7,000;
  Kuroda 5,000. Ishida, Shimazu Yoshihiro, Ukita, Konishi, Ōtani and
  Toyohisa together had **17,900 or fewer**, against the West's own list
  (33,800 in his table 2; 38,000 in his text). Kobayakawa's 8,000–10,000 was therefore decisive by
  itself **[modern: Shiramine 2025, pp. 55–56 and table 2, p. 76]**.
- **Shiramine** (2026) puts Ukita's force on the day at **3,000 or
  fewer**. He argues as follows:
  - eight of Ukita's eleven kumi (組 = sonae) were absent: their heads had
    gone over to Ieyasu, were holding Okayama, had left, or were
    elsewhere;
  - Ōgaki held "about 20,000" before the night march and 7,500 after it,
    so Ishida, Shimazu, Konishi and Ukita together marched out with only
    c. 12,500.
  He rejects Ogawa Hiroki's 11,700 for Ukita
  **[modern: Shiramine 2026, `chron-shiramine-ukita.txt`, pp. 37–39]**.
- **Watanabe Daimon** and **Kasaya Kazuhiko**: no strength figures of
  theirs were found in the fetched texts. Their views on the timing and
  the Mōri are in §3 and §4, second-hand via `wpja-sekigahara.txt`.

**Recommendation for the about-text.** Say the traditional figures
(East 74,000 / 89,000, West 82,000, Kobayakawa 15,600) are NS's 1893
koku arithmetic, and that the lists of 1600 give smaller armies. The map
units (§7) use the lists of 1600 where they exist.

---

## 2. Order of battle

Columns:
- **NS quota** is the 定員 of NS's appendix tables (koku × 3/100).
- **1600 list** is the Fukushima memorandum (East, 8/21) or 備口人数 (West,
  early 8th month).
- **Other** gives the other figures, by source.
- **Jin site** is the traditional position (NS's narrative and map,
  images 0112–0114, and the 朝野舊聞裒藁 placement in `wpja-haichi.txt`).
- **Fought** gives whom they fought, when, and what they lost.

NS lists the East in deployment order (p. 389, note: "順序ハ配備ノ次第ニ依リ祿數ニ拘ラス")
**[Meiji]**.

### 2.1 East at Sekigahara

| Contingent (commander) | NS quota | 1600 list | Other | Jin site (traditional) | Fought; losses |
|---|---|---|---|---|---|
| **Tokugawa Ieyasu**, main body and hatamoto | 凡30,000 | — (Ieyasu's Toyotomi maximum: 30,000, Shiramine 2025 p. 44) | Left Edo 9/1 with "凡三萬二千七百餘人" (NS image 0103); Jesuit letter implies c. 20,000 brought from Edo (Shiramine's reading, jesuit-2); Konoe: "Ieyasu's force" 50,000 | Momokubari-yama (桃配山) at dawn; after 09:00 forward to the east edge of the post town; about 11:00 a further 3–4 chō (NS images 0114, 0117) | Hardly engaged as a body. Its gun captain Fuse Magobei fired the shots at Matsuo in the traditional story (NS image 0118; see §4). Included: the 長柄 1,000 (Hachiōji sennin dōshin), gun captains, bow captains, Ōban (`wpja-haichi.txt` §関ヶ原軍記大成, 家康の旗本, an Edo list) |
| **Ii Naomasa** | 3,600 (120,000 koku) | — | 朝野: his vanguard 2,000 (`wpja-haichi.txt` §兵数) | North of the Nakasendō, east of the post town, beside Tadayoshi (NS map; 朝野: 本道北) | Opened the battle about 08:00 with Tadayoshi and c. 30 horsemen against Ukita (NS image 0115). His 1st and 2nd sonae (Kimata Morikatsu, Suzuki Shigeyasu) with their gunmen followed and joined Fukushima against Ukita (image 0116). After noon pursued Shimazu; Naomasa shot and fell (image 0120) |
| **Matsudaira Tadayoshi** | 3,000 (100,000 koku) | — | — | With Ii | With Ii against Ukita; then the Shimazu pursuit. Wounded by Matsui Saburōbei (NS image 0120; `wpja-noki-guchi.txt`) |
| **Honda Tadakatsu** | 500 (the part of his son Tadamasa's 3,000 he led; NS p. 389 note) | — | 朝野 400; "わずかな手勢" took 90 heads (`forces-wp-ja-本多忠勝.json`) | Guarded the Makita road against Nangū at first (NS image 0114). Moved to the centre after 09:00 (image 0117). 朝野: 十九女池 at the start | Against Konishi and Ukita, then Shimazu (his horse shot), then Ishida (朝野 §備考, via `wpja-haichi.txt`). Toyohisa's head was taken by Honda's men (NS image 0120) |
| **Fukushima Masanori** (with his son Masayuki) | 6,000 (200,000 koku) | **6,500** | 朝野 8,000 | South of the Nakasendō, in front, facing Ukita across the Teradani river. 朝野: "関ヶ原本道南…後方に関明神の森" | Against Ukita all morning. His 800 musketeers opened fire (image 0115). Akashi's front drove him back several chō two or three times (image 0116). His head register of 9/17 lists **208** heads taken by 157 men in 22 kumi **[contemporary: 関原首帳 (福嶋家), read in Shiramine 2016 pp. 107–108]** |
| **Kuroda Nagamasa** | 5,400 (180,000 koku) | **1,300** | — | The far right, on the high ground (Maruyama / Okayama 烽火場, `forces-wp-ja-黒田長政.json`) | Against Ishida. His picked 15 horse with foot, guided by Takenaka, took Shima Sakon in the flank. Suga Rokunosuke's gunmen shot Shima from a knoll (NS image 0116). Pursued Ishida north-west (image 0119) |
| **Takenaka Shigekado** | not in NS's table (Shiramine 2013 notes the omission) | — | — | With Kuroda (客将; 丸山烽火場) | Guided Kuroda's flank party (NS image 0116) |
| **Hosokawa Tadaoki** (長岡; with Tadataka and Okimoto) | 5,100 (170,000 koku) | **2,000** | Hosokawa head list: 136 heads (in fact 135) (Shiramine 2016 n. 6, citing 綿考輯録) | North of the road, between Katō and Kuroda (NS map) | Against Ishida (image 0115); supported Tanaka (image 0116) |
| **Katō Yoshiaki** | 3,000 (100,000 koku) | **1,600** | — | North of the road | Against Ishida |
| **Tanaka Yoshimasa** (with his son Yoshitsugu) | 3,000 (100,000 koku) | **4,000** | 朝野 3,000 | North of the road, the left of the northern group | Against Ishida. Went out ahead and was repulsed more than 1 chō (image 0116). His men caught Ishida on 9/21 (`wpja-ishida.txt`) |
| **Tsutsui Sadatsugu** | 2,850 (95,000 koku) | **1,000** | — | North of the road (NS). Possibly left at the Okayama camp with Horio (関ヶ原御合戦物語, 武家事紀 map, per Shiramine 2013) | Against Ishida, then Konishi (朝野) |
| **Ikoma Kazumasa** | 1,830 (61,000 koku), "about half" because his son was West (NS p. 390 note) | — | 朝野: 20 horse and 300 foot | North of the road | Against Ishida; led the first push and was driven back by Shima Sakon and a large gun (朝野 §小関村方面) |
| **Tōdō Takatora** (with Takayoshi) | 2,490 (83,000 koku) | **1,500** | — | South, on Fukushima's left, facing Ōtani (NS; 朝野: 正則備左手) | Against Ōtani from early morning (image 0115). Won over Wakisaka and the other three before the battle and signalled their turn (image 0118). After Ōtani's fall turned on Ishida (朝野) |
| **Kyōgoku Takatomo** | 3,000 (100,000 koku) | **1,500** | — | With Tōdō | Against Ōtani; then Ishida |
| **Terasawa Hirotaka** | 2,400 (80,000 koku) | — | — | North of the road beside Ii (朝野); NS has him with Tōdō | NS: against Ōtani with Tōdō, then broke Konishi with Togawa (images 0115–0118). Shiramine 2013: his presence is not confirmed in primary sources |
| **Oda Yūraku (Nagamasu)** and his son **Nagataka** | 450 (15,000 koku) | — | — | Centre, east of Tadayoshi, among the 寄合衆 | NS: with the 寄合衆 against Konishi (image 0115). Nagataka killed Toda Katsushige (`wpja-toda.txt`). Yūraku's men killed Gamō Yorisato (NS image 0119) |
| **Furuta** | 1,020 (34,000 koku, under the name 古田重勝) | — | — | Centre (寄合衆) | Against Konishi. NS names Furuta Shigekatsu, but he was at Matsusaka. The man at Sekigahara was Furuta Shigenari (Oribe) (Shiramine 2013; `wpen-Battle_of_Sekigahara.wikitext` note citing Shiramine 2014 pp. 160–161) |
| **Kanamori Nagachika** (with Yoshishige) | 1,140 (38,000 koku), "about half" because Yoshishige took men to Takayama (NS p. 390 note) | — | — | North group | Against Ishida; later fought Shimazu and was thrown back (朝野) |
| **Arima Noriyori** | 300 (10,000 koku) | — | — | Centre | — |
| **Wakebe Mitsuyoshi** | 300 (10,000 koku) | — | — | — | — |
| **寄合衆** (Inoko Kazutoki, Funakoshi Kagenao, the Sakuma brothers, Togawa Michiyasu, Okada Yoshiatsu, Hirano Nagayasu and others) | not in NS's table | — | — | East of Tadayoshi (朝野) | NS: with Oda Yūraku against Konishi; Togawa with Terasawa broke Konishi (image 0118). Togawa Michiyasu was Ukita's former chief retainer |
| Hachisuka Yoshishige (至鎮), Katō Sadayasu, Kuwayama and others | — | — | Hachisuka 18 horse (朝野) | In the Ōzeki van list (Shiramine 2022 table 1) | Small detachments; not drawn |

### 2.2 East facing Nangū (and Ōgaki)

NS: those from Arima Toyouji upward faced Nangū. Horio Tadauji and
Nakamura Kazuhide stayed at the Okayama (Akasaka) camp, Mizuno Katsunari
and Nishio Mitsunori at Sone (against Ōgaki), and Hitotsuyanagi Naomori
at Nagamatsu. NS image 0109 places Ikeda at Goshono near Tarui, Asano at
the ichirizuka between Tarui and Nogami, and Yamauchi and Arima as a
reserve against Nangū **[Meiji: NS p. 388, image 0206; image 0109]**.

| Contingent | NS quota | 1600 list | Other | Post | Fought |
|---|---|---|---|---|---|
| **Ikeda Terumasa** | 4,560 | **6,500** | — | Goshono near Tarui | Pursued Natsuka and Chōsokabe as they fell back; did not pursue Hidemoto, Kikkawa or Ankokuji (朝野 §南宮山方面) |
| **Asano Yoshinaga** | 6,510 | **5,000** | — | Between Tarui and Nogami | As Ikeda |
| **Yamauchi Kazutoyo** | 2,058 | **2,600** | — | Reserve against Nangū | In the Ōzeki van list (group B), not the rear. One of his men is said to have killed Hiratsuka (`wpja-hiratsuka.txt`), which would put some of his men at the front |
| **Arima Toyouji** | 900 | **2,200** | — | Reserve against Nangū | At Kuisegawa on the 14th with Nakamura (NS image 0105) |
| Total | quota 凡26,000; "old records" 13,700餘 for Ikeda, Asano, Yamauchi, Arima | 16,300 [inferred: sum] | 黒田家譜 12,760; 関原軍記大成 13,760 | | |

### 2.3 West at Sekigahara (Ishida's line, west to south)

| Contingent (commander) | NS quota | 1600 list (備口人数) | Other | Jin site (traditional) | Fought; losses |
|---|---|---|---|---|---|
| **Ishida Mitsunari** with **Shima Sakon** (清興) and **Gamō Yorisato** (頼郷; NS writes 郷舎) in front | 5,820 (194,000 koku) | **6,700** (Shiramine: really 1,500–2,000) | 黒田家譜: Shima 3,000+; 関原軍記大成: Shima's group 6,000+; 朝野: Ishida 6,000, other 7,000; Kuisegawa, 9/14: Shima and Gamō with 500+ (NS image 0105) | Ishida on Sasao-yama (笹尾). Shima and Gamō in front at Koike, south-east of Koseki, behind a double palisade with bow and gun men under it (NS image 0113) | Against Kuroda, Takenaka, Tanaka, Hosokawa, Katō, Ikoma, Kanamori, Tsutsui. Shima shot by Kuroda's gunmen and carried off (image 0116). Held 7–8 rounds, then broke. Gamō killed with his son Daizen and 130+ (image 0119) |
| Oda Nobutaka, Itō Morimasa, Kishida Tadauji, the 黄母衣衆 and Osaka bow and gun men | Itō 900; Kishida 300; "豊臣麾下ノ士" 凡1,000; Nobutaka unknown | — | 朝野: the units "北の山手沿い" 28,800 (sic, as printed there) | On Ishida's right (NS image 0113) | With Ishida |
| **Shimazu Yoshihiro** (惟新) | 凡800 | **5,000** (a target) | Letter of 8/20: "さつまの仕立僅千人之内" (under 1,000 of his own men). Reinforced by about 390 from Satsuma (`wpja-yoshihiro.txt`). NS 汎称 for both Shimazu: 1,500. `wpja-noki-guchi.txt`: "布陣時1500人" | Koike village, 1.5 chō to Ishida's right, facing south-east. Toyohisa in front, Yamada Arinaga to the right, Yoshihiro's main body with Chōjuin (Ata) Moriatsu: four 段 (NS image 0113) | Did not move until the rout. Then broke out south-east past the East, and the pursuit cost Ii and Tadayoshi wounds. About 80 reached Satsuma (NS image 0120; `wpja-noki-guchi.txt`) **[contemporary: Shimazu letters, read in Shiramine 2025 pp. 48–49]** |
| **Shimazu Toyohisa** | 858 (28,600 koku) | not listed | His Toyotomi levies were 476 and 800, a separate sonae (Shiramine 2025 p. 49) | Front of the Shimazu | Killed in the breakout (NS image 0120) |
| **Konishi Yukinaga** | 6,000 (200,000 koku) | **2,900** | 朝野: 5,000 (hatamoto 2,000); 1,000 on entering Ōgaki | North Tenmanyama (天満山) foot, facing the Teradani river. Front body and main body (NS image 0113) | Against the 寄合衆 (Oda Yūraku and others), Terasawa, Togawa, and later Tsutsui. Broke first among the main line (NS image 0118–0119) |
| **Ukita Hideie** with **Akashi Teruzumi** (全登) in front | 17,220 (574,000 koku) | **18,000** (Shiramine 2025: at most 10,000; Shiramine 2026: 3,000 or fewer) | NS narrative: Akashi's front 8,000 (image 0116). 朝野: 15,000; 8,000 (hatamoto 3,000); 20,000 (van 12,000). NS 汎称 for Ukita, Kawajiri and Kasuya: 18,000 | Before (south of) Tenmanyama, his right on the Nakasendō. Arrived last. Front body and main body (image 0113); deployed in five 段 (image 0115) | Against Fukushima and Ii from c. 08:00. Repulsed Fukushima several chō. Routed after Konishi with 2,000+ casualties (image 0119). Ukita held back by Akashi, then fled |
| Kawajiri Hidenaga (NS: 川尻直次), Kasuya Takenori and others | Kawajiri 300; Kasuya 360 | — | — | On Ukita's right (朝野) | With Ukita. Kawajiri killed (`forces-wp-ja-河尻秀長.json`: died 1600) |
| **Ōtani Yoshitsugu** | 1,500 (50,000 koku) | **1,200** | 朝野: Yoshitsugu 600, Ōtani Yoshikatsu 2,500, Kinoshita 1,000, Hiratsuka and Toda 500+; Ōtani group with the four "15,000". Wikipedia ja (no source): Ōtani group 1,500 and the four 4,200, total 5,700 | Yamanaka (Fujikawa heights). Front behind the Fujikawa: Yoshikatsu and Yoritsugu with Hiratsuka; Toda to the left. Main body of 600 picked men 8 chō behind, set obliquely towards the four, secretly against Kobayakawa (NS image 0113) | Against Tōdō, Kyōgoku and (NS) Terasawa from the start. At about noon turned 600+ on Kobayakawa and drove him back 5 chō, killing the monitor Okudaira Sadaharu and c. 30. Repulsed the main body (370+ killed or wounded) for 180+ of his own (image 0118). Destroyed when the four turned. Ōtani killed himself (image 0118) |
| **Ōtani Yoshikatsu** (吉治) | (in Ōtani's) | — | 朝野 2,500 | Front | Fled to Echizen (image 0118; `forces-wp-ja-大谷吉治.json`) |
| **Kinoshita Yoritsugu** | 750 (25,000 koku) | **700** | 700+ given him by his father on the northern front (`forces-wp-ja-木下頼継.json`) | Front | Fled to Echizen; died that year, or killed at Sekigahara |
| **Hiratsuka Tamehiro** | 360 (12,000 koku) | — | "前備え360人" (`wpja-hiratsuka.txt`) | Front, joined to Ōtani | Turned back from the front against Kobayakawa; killed when the four turned (image 0118) |
| **Toda Katsushige** (勝成, also 重政) | 300 (10,000 koku) | **500** | — | To the left of Ōtani's front | As Hiratsuka; killed by Oda Nagataka (`wpja-toda.txt`) |

### 2.4 West who turned or stood by

| Contingent | NS quota | 1600 list | Other | Jin site | What they did |
|---|---|---|---|---|---|
| **Kobayakawa Hideaki** (秀秋), with Hiraoka Yorikatsu and Inaba Masanari as his left and right heads, and Matsuno Shigemoto | 15,675 (522,500 koku) | **8,000** (Shiramine 2025: possibly 10,000, his Keichō levy; "perhaps fewer in fact") | NS narrative 8,000, plus 100 armoured men with oak clubs (image 0100). 朝野: 8,000 (hatamoto 3,000); 10,000; 20,000; van (Inaba, Hiraoka, Matsuno) 6,700. Jesuit: Hidemoto's 12,000 were fortifying a castle in the 8th month, perhaps Matsuo (Shiramine's guess, jesuit-2) | Matsuo-yama (松尾山), the old fort, from 9/14 (NS image 0100). Shiramine 2016 and 2025: by the fight he was down at the knoll in front of Matsuo; the lidar work (Senda) puts him at the foot, not the top | Attacked Ōtani (§4). Matsuno Shume would not fight (image 0118). Lost about 400 (image 0121). After the battle marched on Sawayama with Wakisaka, Kutsuki and Ii |
| **Wakisaka Yasuharu** (with Yasumoto) | 990 (33,000 koku) | **1,200** | about 1,000 (`wpja-wakisaka.txt`) | Hirano, below Matsuo (NS image 0113); "the knoll in front of Matsuo" | Turned after Kobayakawa; attacked Hiratsuka and Toda, then Konishi (朝野) |
| **Kutsuki Mototsuna** | 600 (20,000 koku) | — | — | Hirano | As Wakisaka |
| **Ogawa Suketada** (with Suketada's son Sukeshige) | 2,100 (70,000 koku) | **2,500** (三成書状, via `wpja-haichi.txt`) | 朝野: Ogawa and Kutsuki 2,000 | Hirano | As Wakisaka |
| **Akaza Naoyasu** | 600 (20,000 koku) | — | — | Hirano | As Wakisaka |
| The four together | 4,290 [inferred: sum] | — | NS 汎称 5,000 | | Turned on Tōdō's signal (NS image 0118) |
| **Mōri Hidemoto** with **Kikkawa Hiroie** (and Fukuhara Hirotoshi) | 凡16,000 "including Terumoto's and Kikkawa's troops" | Mōri Terumoto 41,500 in all, of which 10,000 "left with Hidenari (Hidemoto?)" and 30,000+ with Terumoto at Osaka | Jesuit: Hidemoto's force "about 12,000" in Mino in the 8th month. 黒田家譜: Nangū and Kurihara 23,800+ | Hidemoto on the summit of Nangū (南宮山). Kikkawa below him in front. Lidar: no camp on the summit; probably at the north foot near the shrine (Senda, via Shiramine 2025 otani-nangu p. 38) | Did not move. Kikkawa had sent hostages and an oath through Kuroda on 9/14 (NS image 0107). Went off to Ōmi after the battle (image 0120) |
| **Ankokuji Ekei** | 1,800 (60,000 koku) | (within Mōri's 41,500) | — | Okagahana (岡ヶ鼻), east foot of Nangū (NS image 0113) | Did not fight. 古今武家盛衰記: 700 horse and 3,000 foot (`forces-wp-ja-安国寺恵瓊.json`). Fled; captured 9/23, executed at Kyoto 10/1 with Ishida and Konishi |
| **Natsuka Masaie** | 1,500 (50,000 koku) | **1,000** | 1,100 (朝野) | Okagahana | Did not join the main fight. Japanese Wikipedia (no source given) has him skirmish with Asano near the Nangū shrine and exchange fire with Ikeda before the battle (`forces-wp-ja-長束正家.json`). Fell back to Ise, losing 50+ to Yamaoka Kagetomo (NS image 0120). Lent the Shimazu one rider as a guide (`wpja-noki-guchi.txt`) |
| **Chōsokabe Morichika** | 6,660 (222,000 koku) | **2,100** | Shimazu letters of 8/21 and 9/7: brought **5,000 with 1,500 guns** against a levy of about 2,000 **[contemporary: read in Shiramine 2025 p. 52]** | Kurihara-yama (栗原山) | Did not fight. Fell back to Ise, losing 80+ to Tokunaga and others (NS image 0120) |
| Ōgaki garrison (Fukuhara Nagataka and others) | 凡4,000 (Fukuhara 600, Takahashi 1,500, Akizuki 900, Kakimi 600, Sagara 540, Kumagai 450, Kimura 300) | Fukuhara 500 | NS narrative: 7,500 left in Ōgaki (image 0110) | Ōgaki castle (off the map) | Besieged; surrendered after the battle |

---

## 3. Revisionist differences, contingent by contingent

| Point | Traditional (NS 1893, after the Edo maps) | Revisionist | Mark |
|---|---|---|---|
| Where the West stood | A crescent round the Sekigahara basin: Ishida at Sasao, Shimazu at Koike, Konishi and Ukita before Tenmanyama, Ōtani at Yamanaka, the four at Hirano, Kobayakawa on Matsuo. NS itself says its map is "about 08:00, provisional; no old record attests the formations" | Shiramine 2016: the main body (Ishida, Ukita, Konishi, Toyohisa in front, Yoshihiro behind) stood close together at **Yamanaka**, facing east, west of the basin. Ōtani stood forward in the Sekigahara area and took the first blow. The Shimazu retainers' memoirs (旧記雑録後編三) are the basis. Shiramine 2026 adds that Ukita's 陣場 was near 自害峯 (Fujishita) and accepts Takahashi Yōsuke's placing of Ishida on the same hill (戸田左門覚書). The Edo placement of Ishida at Sasao "is found only in later sources" | [Meiji: NS legend on `forces-ns-771071-0029.jpg`] [modern: Shiramine 2016, 2026] |
| Ōtani | Yamanaka, Fujikawa heights | Shiramine 2025 (otani-nangu): Tōdō Shinshichirō's papers say Ōtani was "at Nangū" / "below Nangū" with a 城戸口. Combined with Konoe's "青野カ原", Shiramine suggests Ōtani fought below Nangū, near Aonogahara, far to the east, with Kobayakawa near him. The 高山公実録 editors (1818–30) had called this a mistake | [modern: Shiramine 2025, pp. 37–38] |
| Ukita's strength | 17,000–18,000, Akashi 8,000 in front | Shiramine 2025: at most 10,000. Shiramine 2026: 3,000 or fewer (only three of eleven kumi present, plus the guard guns) | [modern] |
| Akashi Teruzumi | Commands Ukita's front against Fukushima (NS image 0116) | Shiramine (from the Jesuit letter): Akashi led the West's "first line" but stood near Kobayakawa. When the turncoats left him isolated "at the start of the battle", he fought on foot and was saved by his friend Kuroda Nagamasa. Shiramine 2026: Akashi stood away from Ukita, near Kobayakawa | [contemporary: Jesuit 1600 annual letter supplement, read in jesuit-2 §7] [modern: Shiramine] |
| Ishida's strength | 5,820–7,000; Shima's group 3,000–6,000 (Edo) | Shiramine: 1,500–2,000 | [modern: Shiramine 2025 p. 47] |
| Shimazu | 1,500 (old records) or 3,000+ (some Edo accounts) | Under 1,000 of Yoshihiro's own, plus Toyohisa's few hundred and c. 390 reinforcements | [contemporary letters, read in Shiramine 2025] |
| Kobayakawa's strength | 15,600 (NS quota) in modern popular writing; NS narrative 8,000 | 8,000 (the West's own list); possibly 10,000 (his levy); perhaps fewer | [contemporary: 備口人数] [modern: Shiramine 2025] |
| When Kobayakawa turned | About noon, after the "warning shot" (NS image 0118; Murdoch p. 418) | Shiramine: at the opening (about 10:00, 巳の刻), from the knoll in front of Matsuo, and the West broke "at once". Kasaya: about noon (島津家臣 貼佐宗辰覚書 "午の刻"; 惟新公御日記 "fighting for some hours, then Kobayakawa came out"). The 9/17 letter of Ishikawa Yasumichi and Hikosaka Motomasa says Kobayakawa, Wakisaka and the Ogawa "裏切" and the rest were killed in the pursuit | [modern: Shiramine 2016; Kasaya, via `wpja-sekigahara.txt` §合戦の開始時刻] |
| When the four turned | Shortly after Kobayakawa's main body came down, on Tōdō's signal (NS image 0118) | Shiramine: together with Kobayakawa, at the start. The Jesuit letter puts "three other lords" turning with him "as the fight began" | [Meiji] [contemporary: Jesuit, read in jesuit-2] |
| The warning shot (問鉄砲) | Fuse Magobei and Fukushima's Hotta Kan'emon fire at Matsuo near noon (NS image 0118) | Shiramine: absent from all sources up to the 1660s. Its earliest form is in 井伊家慶長記 (copy of 1672), where Tōdō fires on his own decision; Goza Yūichi finds it in 慶長軍記 (1663). Fiction. Kasaya: 備前老人物語 has Kobayakawa's men hearing shots fired at them from the foot, so something of the kind may lie behind it | [modern: Shiramine toideppo-1/2; Kasaya and Goza, via `wpja-sekigahara.txt` §小早川秀秋の陣に対する家康の銃撃] |
| Mōri on Nangū | Hidemoto on the summit, kept back by Kikkawa's pact | Watanabe Daimon: Kikkawa's pact of 9/14 was a truce between Ieyasu and Terumoto, made with Terumoto's knowledge but not told to Hidemoto or Ankokuji. Mitsunari Junji: Terumoto at most tolerated it. Lidar (Senda Yoshihiro): no large camp on the summit | [modern: Watanabe; Mitsunari, via `wpja-sekigahara.txt` §吉川広家; Senda via Shiramine 2025 otani-nangu p. 38] |
| Ii's "breaking ahead" | Ii and Tadayoshi slip past Fukushima's van to start the fight (NS image 0115; 黒田家譜 c. 300 men; 関原軍記大成 40–50 horse) | Kasaya: an arranged reconnaissance in the fog. Watanabe: Ii was the field commander and the first attack was agreed | [Edo, via Wikipedia] [modern: Kasaya; Watanabe, via `wpen-Battle_of_Sekigahara.wikitext`] |
| Who was present | NS list | Shiramine 2013: Furuta was Shigenari (Oribe), not Shigekatsu. Takenaka and the 寄合衆 are missing from NS. Terasawa is unconfirmed. Tsutsui is perhaps at Okayama. Sakai Ietsugu was with Hidetada, not at the battle. Ii stood beside Fukushima, not far from him | [modern: Shiramine 2013] |
| The Ōzeki order | — | The East's own order of 9/14(?) has the van in six groups (A: Tanaka, Katō, Fukushima, Tsutsui, Inaba Sadamichi, 13,100+; B: Yamauchi, Hosokawa, Hitotsuyanagi; C: Kuroda, Terasawa, the Kanamori, Hachisuka, Ikoma, Katō Sadayasu, Togawa, Takenaka; D: Tōdō, Kyōgoku; E: Furuta, Arima Toyouji, Kuwayama, Inoko, Funakoshi; F: Sakuma, Hirano, Oda Nagataka, Okada, Nonomura). Ieyasu sits 7–8 chō behind with the Tokugawa lords to his right rear (Ii, Honda, Tadayoshi); Asano and Ikeda form the rearguard. It is an order of march, not a deployment, but Yamauchi, Arima and Hitotsuyanagi are in the van, as in the "group A" Edo maps | [contemporary: read in Shiramine 2022 table 1, pp. 175–177] |

---

## 4. Side-changing

**Kobayakawa Hideaki.**
- **Traditional (NS; Murdoch).** Kobayakawa watched from Matsuo all
  morning. Ieyasu's gun captain Fuse Magobei and Fukushima's Hotta
  Kan'emon fired at Matsuo near noon. Kobayakawa then sent Hiraoka
  Yorikatsu and Inaba Masanari down as his left and right heads, and 600
  musketeers fired on Ōtani.
  - Ōtani had expected this. He met them with his 600+ main body, and
    Toda and Hiratsuka turned from the front to help. They drove the
    attackers back 5 chō, killing the East's monitor Okudaira Sadaharu
    and c. 30.
  - Kobayakawa then brought down his main body, which was repulsed again
    with 370+ killed or wounded, against 180+ of Ōtani's.
  - Matsuno Shume (Shigemoto) would not fight
    **[Meiji: NS image 0118; modern: Murdoch p. 418]**.
- **Revisionist.** Kobayakawa came down at once, from the knoll in front
  of Matsuo where he had moved, and attacked Ōtani at the start (about
  10:00). The West broke "即時" (at once: Kikkawa's draft letter,
  "山中のことは即時に乗り崩され", read in Shiramine 2016). Kobayakawa's own
  letter of 9/19 places the fight "関ヶ原表"
  **[contemporary, read in `chron-shiramine-yamanaka-2016.txt`]
  [modern: Shiramine 2016]**.
- **The arrangement before the battle.** Hiraoka and Inaba arranged an
  exchange of hostages (Hiraoka's brother Sukeshige), and Ii and Honda
  sent them an oath (NS 附録文書 no. 108). Approaches to Kobayakawa
  predate 8/28 (`wpja-sekigahara.txt` §小早川秀秋の裏切りの理由) **[Meiji: NS
  image 0107]**.

**The four: Wakisaka, Kutsuki, Ogawa, Akaza.**
- Tōdō won Wakisaka over, and through him Kutsuki, Ogawa and Akaza (NS
  image 0108). They moved their camp because of Kobayakawa's arrival on
  9/14 (image 0100).
- **Traditional.** When Kobayakawa's main body came down, Tōdō signalled
  and the four turned on Ōtani's flank. Toda and Hiratsuka were killed
  (image 0118). After Ōtani's fall Wakisaka and Kutsuki went on against
  Konishi (朝野, via `wpja-haichi.txt` §行長隊).
- **Revisionist.** They turned with Kobayakawa at the start (the Jesuit
  letter's "three other lords"; Shiramine).
- **Afterwards.** Wakisaka kept his lands; Kutsuki lost some; Ogawa and
  Akaza lost theirs (`wpja-wakisaka.txt`).

**Whom each attacked.** Kobayakawa: Ōtani's main body, then (NS)
Hiratsuka and Toda, and later the rear of Ukita and Konishi (Murdoch p.
418; NS has Konishi break first). The four: Hiratsuka and Toda, then
Ōtani's flank; afterwards Konishi.

**Who stayed neutral.**
- **Mōri Hidemoto** (on Nangū) was held by **Kikkawa Hiroie**, who stood
  in front of him and had promised Ieyasu, through Kuroda and Fukushima,
  not to fight. The pact was sealed on 9/14 with hostages and the oath of
  Honda and Ii (附録文書 no. 107) **[Meiji: NS image 0107]**.
- **Ankokuji, Natsuka and Chōsokabe** were blocked by Kikkawa's
  inaction. In NS's words (Murdoch's translation, p. 420), they "were
  detained by the inactivity of Mōri's troops".
- **Shimazu** stood by inside the West's own line until the rout. NS
  gives the story that he turned away Ishida's messenger (image 0117);
  the night-attack quarrel behind it is from 落穂集 (1727), and Kirino
  Sakujin rejects it (`wpja-sekigahara.txt` §島津義弘の夜襲策).
- **Matsuno Shigemoto**, one of Kobayakawa's heads, refused to attack
  (NS image 0118; `wpja-kobayakawa.txt`: "小早川勢より離脱").

**For the map, in time.**
- **Traditional layer.** Kobayakawa's units: formed on Matsuo until
  about 12:00. The van (Hiraoka, Inaba) moves at about 12:00, is engaged
  with Ōtani's main body and is thrown back; the main body comes down
  about 12:30. The four are engaged from about 12:30, against
  Hiratsuka and Toda. Matsuno stays formed.
- **Shiramine layer.** All of Kobayakawa and the four engaged from the
  first moment (about 10:00), already standing at the foot.
- In both: the side flag of these units switches when they attack (the
  map shows them in the West's colour until then; see §8).
- The Nangū units are formed all day, then gone (Ankokuji, Natsuka,
  Chōsokabe to Ise; Mōri and Kikkawa to Ōmi) in the afternoon.

---

## 5. How the armies of 1600 formed up

**The sonae (備).** The basic tactical unit was the sonae (Shiramine
quotes Higuchi Takaharu: "戦国大名軍隊の戦術基本単位"). A daimyo's kumi (組,
the retainer groups of his register) became his sonae in war.

- **Fukushima.** His register of 1614 (for Osaka) has 18 kumi in four
  sonae: 一番備 (5 kumi), 二番備 (6), the son's 旗本備 (4) and a 跡備 (3), with
  388 mounted samurai in all.
  - The first sonae had by far the most gunmen (over 100). The rear
    sonae had none.
  - Mounted men plus gun ashigaru: 204, 180, 216 and 63 in the four
    sonae.
  - At Sekigahara the head register shows 22 kumi, so Shiramine reckons
    five sonae: van, middle, Masayuki's hatamoto, Masanori's hatamoto,
    rear.
  - Fukushima Tanba led the first sonae and Ozeki Iwami the second
    **[contemporary: 関原首帳 (9/17) and 大坂陣備人数帳 (1614), read in
    Shiramine 2016 pp. 107–112]**.
- **Ukita.** The register of 1599 has 11 kumi, each a sonae.
  - Guns were issued in units of 40 to the kumi of the chief retainers
    (six kumi, 240 guns), with 40 more for the direct retainers.
  - Ukita's own 御鉄炮衆 had 16 companies, 550 guns (companies of 39, 38,
    30 and 20 men).
  - Only 70 bows (3 companies), and no spear companies at all in the
    register.
  - In all 830 guns against a levy of 10,000 **[contemporary: 慶長初年宇喜多秀家士帳,
    read in Shiramine 2026 pp. 32–33]**.
- **Size and make-up of a sonae.** Japanese Wikipedia, citing modern
  surveys, gives a sonae as usually 300–800 men, and a lord's own 本陣備
  about 1,500. Several sonae made a 一手 of about 2,000–5,000, the force
  of a 100,000-koku daimyo. Its worked example is one of the nine sonae
  of the Maebashi Sakai house (125,000 koku), as in mid-Edo
  (Takagi Shōsaku 1990). That sonae had 354 men with 32 riding horses
  and 22 pack horses:
  - flag group, 33;
  - two gun companies of 36 ashigaru each (54–55 men with their
    followers);
  - a long-spear company of 30 ashigaru (38);
  - 22 mounted samurai with 58 followers (80);
  - a bow company of 19 ashigaru (30);
  - the commander's party, 32;
  - the train.
  In battle the ashigaru companies formed the front in lines, without
  close order, and the mounted men stood behind to break through. There
  was no fixed drill. Wikipedia illustrates this with Ieyasu's 本陣備 on
  the Fukuoka Sekigahara screen (`forces-wp-ja-備.json` §規模と構成,
  §戦闘隊形) **[modern, second-hand; an Edo example, a century after
  1600]**.
- **Gunmen with their masters.** In Fukushima's head register each gunman
  is entered as "so-and-so's gunman", so gun ashigaru stayed with the
  samurai they belonged to (in groups of 20, 30 or 50). Shiramine doubts
  the usual picture of separate gun, bow and spear bodies **[modern:
  Shiramine 2016 p. 110]**.
- **Numbers.**
  - Fukushima's 6,500 were about 9.5 times his retainers on the books
    (686, in the 1614 list), or about ten men for each mounted samurai
    (630 mounted in a later register) **[modern: Shiramine 2016 n.
    27]**.
  - The Ōzeki van of 40,000 men in 26 sonae averages about 1,540 men a
    sonae **[contemporary, read in Shiramine 2022 p. 175]**.
- **Arms.** NS ranks the arms in battle as guns, then spears, bows and
  swords **[Meiji: NS 附記 第一章, images 0200–0202]**. Its evidence:
  - Date Masamune's reinforcements: 2,300 men with 1,200 guns, 850
    spears and 250 bows; another 1,500 with 700 guns, 550 spears and 250
    bows.
  - Kikkawa's wounded at Anotsu: 126 from guns, 60 from spears, 24 from
    arrows, 1 from a sword.
  - Guns were matchlocks of 3.5 to 30 monme (those of 6 monme or less
    were called tanegashima), used at the opening and useless in heavy
    rain.
  - Spears of 9 shaku, 2 ken and 3 ken. Naginata were rare.
  - Toyohisa fought with a bow on horseback.
  - Chōsokabe's 5,000 had 1,500 guns (Shimazu letter of 9/7, read in
    Shiramine 2025 p. 52).
- **Gunfire on the day.**
  - Fukushima opened with 800 musketeers; Kobayakawa's attack began with
    600 (NS images 0115, 0118).
  - Kuroda's gunmen shot Shima Sakon (image 0116).
  - The Jesuit letter has Kuroda marvelling that Akashi survived "the
    rain of bullets" **[contemporary, read in jesuit-2]**.
- **Horses.** Commanders and senior retainers fought mounted. Kuroda gave
  Akashi his own horse and took a retainer's (Jesuit letter, read in
  jesuit-2: Shiramine's point that both fought on horseback). Ii charged
  with about 30 horsemen (NS image 0115) and pursued Shimazu with 100+
  horse (`wpja-ii.txt`). "700 horse twice" charged the Shimazu (井上主膳覚書,
  read in Shiramine 2016).
- **Konida.** The pack horses were kept off the road. Fukushima's men
  threw Ukita's rear konida into disorder in the fog **[Meiji: NS 附記
  第二章, image 0203]**.
- **Frontage.** No source of the period gives the frontage or depth of a
  sonae.
  - NS's battle map draws every contingent as a column at a provisional
    "5 mm = 1,000 men". The base map is 1:20,000, so that is **100 m per
    1,000 men** of bar length. NS says no old record attests the
    formations **[Meiji: legend of 關原本戰之圖, `forces-ns-771071-0029.jpg`]**.
  - My working figure: a sonae of 1,000 men on the defence has its guns
    and bows in front, 2–3 ranks at about 1 m a file, so 100–150 m. Long
    spears stand behind, then mounted samurai with their followers, and
    the commander's guard. Allow about **5 m² a man**, horses and
    intervals included, which gives about 100 m × 50 m for 1,000 men
    **[inferred]**.
  - Big contingents stood in successive sonae: Ukita in five 段 (NS
    image 0115), the Shimazu in four 段 (image 0113).
- **Hill camps.** On a hill the commander's 本陣 was screened by 陣幕
  (cloth curtains with the crest), with the 馬印 (great standard) and
  rows of banners (幟).
  - The West's front at Ishida's camp had a double palisade with bow and
    gun men under it (NS image 0113).
  - Ieyasu planted his golden fan standard, seven hollyhock-crest flags
    and twenty white flags at the Okayama camp on 9/14 (NS image 0105:
    "金扇…葵章旗七旒…白旗二十旒").
  - Lidar work finds earthworks at Tamagi (玉城) and none on Nangū's
    summit (`wpja-sekigahara.txt` §玉城) **[modern]**.
  - Japanese Wikipedia's only entry on 陣幕 is one line on a
    disambiguation page: curtains hung on stakes (幕串) in the open to make
    a camp, "故実作法に基づいた" (`forces-wp-ja-陣幕.json`). The rest of the
    picture above (curtains with the crest round the 本陣, the 馬印 and
    rows of 幟) is general knowledge, not sourced here **[inferred]**.
  - Ankokuji's standard was a canopy (天蓋) and his flags white with a
    single stroke (一), and he had 700 horse and 3,000 foot (古今武家盛衰記,
    via `forces-wp-ja-安国寺恵瓊.json`) **[Edo]**.
- **Ii's red sonae (赤備え).** Ii's troops wore red armour. Ii had been
  given Takeda veterans, among them Yamagata Masakage's old men, after
  the war for the Takeda lands (天正壬午の乱, 1582), and he dressed his
  force in red after them. At Hikone even the ashigaru wore red
  (`forces-wp-ja-赤備え.json`) **[modern]**. Wikipedia en
  speaks of "3,600 crimson-clad" (Turnbull and Rava 2012, Bryant 1995,
  via `wpen-Battle_of_Sekigahara.wikitext`), which is NS's quota figure
  again **[modern, second-hand]**.

---

## 6. Losses

| Source | West | East | Mark |
|---|---|---|---|
| NS | "西軍諸隊合計八千餘人"; Kobayakawa about 400 | not recorded | [Meiji: NS image 0121] |
| 関原始末記 (1656) | c. 8,000 dead | — | [Edo, via `wpja-sekigahara.txt`] |
| 関原軍記大成 (1713) | 32,600 dead; Shimazu escapees c. 50 | — | [Edo, via `wpja-haichi.txt`] |
| 朝野舊聞裒藁 (summary) | 28,000; others 4,000 (heads shown at the inspection), 30,000, 32,600, 35,270 | 3,700 | [Edo, via `wpja-haichi.txt` §死者] |
| Konoe Sakihisa, 9/20 | 4–5,000 killed | — | [contemporary, via `wpja-sekigahara.txt`] |
| Murdoch | 8,000 of 40,000 engaged (20 %) | "If we allow 7,000 out of the 60,000" (his guess) | [modern: Murdoch p. 419] |
| NPS | "30,000 men lay dead" (both sides, no source) | | [modern: NPS] |

By contingent:
- **Fukushima's men** took 208 heads (head register, 9/17) **[contemporary,
  read in Shiramine 2016 p. 107]**. **Hosokawa's** took 136 (135 by
  count) **[contemporary: 綿考輯録, via Shiramine 2016 n. 6]**.
- **Ōtani.** In the counter-attack he lost 180+ to Kobayakawa's 370+.
  Then the whole group was destroyed (NS image 0118). Ōtani, Hiratsuka
  (with his son Shōbei) and Toda (with his son Naiki) were killed
  (`wpja-hiratsuka.txt`, `wpja-toda.txt`).
- **Ukita**: 2,000+ casualties in the rout (NS image 0119).
- **Ishida**: Gamō Yorisato killed with 130+ (NS image 0119); Shima
  Sakon killed or vanished.
- **Shimazu**: 1,500 at the start; about 300 at the breakout
  (`wpja-yoshihiro.txt`); 80-odd reached Satsuma (NS image 0120;
  `wpja-noki-guchi.txt`). The Tenshōji register lists 35 of Toyohisa's
  men killed with him (`wpja-toyohisa.txt`).
- **Natsuka**: 50+ killed in the retreat by Yamaoka Kagetomo.
  **Chōsokabe**: 80+ killed by Tokunaga and others (NS image 0120).
- **East named casualties**: Ii and Tadayoshi wounded (NS image 0120).
  Okudaira Sadaharu (the monitor with Kobayakawa) was mortally wounded
  (NS image 0118; `wpja-otani.txt`). Honda's horse was shot (朝野).
- **Day before (Kuisegawa, 9/14)**: Nakamura Kazuhide's officer
  Noichishiki Tanomo was killed with 30+ named men (NS image 0106).

**Recommendation.** West about 8,000 killed (NS; 関原始末記) and East
unknown, perhaps 3–4,000 (朝野's 3,700). Say the East's loss was not
recorded.

---

## 7. Proposed map units

How the numbers were chosen:
- **Men.** Use the 1600 list figure where one exists: the Fukushima
  memorandum for the East, 備口人数 for the West.
  - Where the commander's own letters contradict the list, the letters
    win. Shimazu was under 1,000 of his own plus reinforcements, so 1,500
    in all; Chōsokabe brought 5,000.
  - Ukita is capped at his Toyotomi maximum of 10,000 (Shiramine 2025).
  - Elsewhere NS's quota is used, halved where NS itself says so (Ikoma,
    Kanamori) and for Terasawa, whose home was as distant as Kuroda's
    **[inferred]**.
  - Ieyasu's main body is 20,000 (Jesuit-derived; Shiramine's 30,000
    ceiling for all Tokugawa troops) **[inferred]**.
- **Frontage and depth.** frontage = 100 m × (men/1000)^0.7, rounded to
  5 m (minimum 40). depth = 5 m² × men ÷ frontage, rounded to 5 m
  (minimum 30). So 1,000 men take 100 × 50 m and 6,000 take 350 × 85 m.
  This is the §5 working figure of about 5 m² a man, made wider than
  deep and flattened for big blocks, which stood as several sonae one
  behind another **[inferred]**.
- **Type.** Every daimyo force was mixed (guns, bows, spears, mounted
  samurai with followers), so the type is `infantry`, except Ieyasu's
  command group (`headquarters`).
- **Echelon** by size: under 700 men `battalion`, 700–2,500 `regiment`,
  2,500–7,000 `brigade`, over 7,000 `division` **[inferred]**.
- **Commander ids** match people.md.

Facing: the East faces west (towards Ishida's line); the West faces east.
Nangū faces north-west, down onto the Nakasendō.

### 7.1 East

| id | Unit | Short label | Type | Echelon | Men | Frontage m | Depth m | Commander id | Note |
|---|---|---|---|---|---|---|---|---|---|
| e-ieyasu-van | Ieyasu's hatamoto, van (gun and bow captains, 長柄 of the Hachiōji men) | Ieyasu van | infantry | brigade | 6,000 | 350 | 85 | ieyasu | Momokubari-yama, moves forward after 09:00 and at 11:00 |
| e-ieyasu-hq | Ieyasu and his guard, golden fan standard | Ieyasu | headquarters | brigade | 6,000 | 350 | 85 | ieyasu | the person rides with this unit |
| e-ieyasu-rear | Ieyasu's rear (Ōban, Shoinban, Ōsuga, Honda Narishige) | Ieyasu rear | infantry | division | 8,000 | 430 | 95 | ieyasu | stays near Momokubari; 朝野 has Ōsuga and Honda Narishige join against Ishida after noon |
| e-ii-1 | Ii Naomasa, first and second sonae (Kimata, Suzuki), red armour | Ii (front) | infantry | regiment | 2,000 | 160 | 60 | ii-naomasa | 朝野's vanguard 2,000 |
| e-ii-2 | Ii Naomasa, main body | Ii | infantry | regiment | 1,600 | 140 | 55 | ii-naomasa | NS quota 3,600 less e-ii-1 |
| e-tadayoshi | Matsudaira Tadayoshi | Tadayoshi | infantry | brigade | 3,000 | 215 | 70 | matsudaira-tadayoshi | NS quota |
| e-honda | Honda Tadakatsu | Honda | infantry | battalion | 500 | 60 | 40 | honda-tadakatsu | Makita road, then the centre |
| e-fukushima-1 | Fukushima, first sonae (Fukushima Tanba; Kani Saizō; the 800 guns) | Fukushima 1 | infantry | regiment | 2,000 | 160 | 60 | fukushima-masanori | memorandum 6,500 split 2,000 / 2,000 / 2,500 |
| e-fukushima-2 | Fukushima, second sonae (Ozeki Iwami) | Fukushima 2 | infantry | regiment | 2,000 | 160 | 60 | fukushima-masanori | |
| e-fukushima-3 | Fukushima Masanori and Masayuki, hatamoto and rear | Fukushima | infantry | regiment | 2,500 | 190 | 65 | fukushima-masanori | |
| e-kuroda | Kuroda Nagamasa | Kuroda | infantry | regiment | 1,300 | 120 | 55 | kuroda-nagamasa | memorandum (NS 5,400) |
| e-takenaka | Takenaka Shigekado | Takenaka | infantry | battalion | 200 | 40 | 30 | takenaka-shigekado | with Kuroda; size a guess (a small Mino lord, not in NS's table) |
| e-hosokawa | Hosokawa Tadaoki | Hosokawa | infantry | regiment | 2,000 | 160 | 60 | hosokawa-tadaoki | memorandum (NS 5,100) |
| e-kato | Katō Yoshiaki | Katō | infantry | regiment | 1,600 | 140 | 55 | kato-yoshiaki | memorandum |
| e-tanaka | Tanaka Yoshimasa | Tanaka | infantry | brigade | 4,000 | 265 | 75 | tanaka-yoshimasa | memorandum |
| e-tsutsui | Tsutsui Sadatsugu | Tsutsui | infantry | regiment | 1,000 | 100 | 50 | tsutsui-sadatsugu | memorandum; perhaps at Okayama instead |
| e-ikoma | Ikoma Kazumasa | Ikoma | infantry | regiment | 900 | 95 | 45 | ikoma-kazumasa | half NS quota |
| e-todo | Tōdō Takatora | Tōdō | infantry | regiment | 1,500 | 135 | 55 | todo-takatora | memorandum |
| e-kyogoku | Kyōgoku Takatomo | Kyōgoku | infantry | regiment | 1,500 | 135 | 55 | kyogoku-takatomo | memorandum |
| e-terasawa | Terasawa Hirotaka | Terasawa | infantry | regiment | 1,200 | 115 | 50 | terasawa-hirotaka | half NS quota; presence doubted |
| e-oda-yuraku | Oda Yūraku and Nagataka | Oda Yūraku | infantry | battalion | 450 | 55 | 40 | oda-nagamasu | NS quota |
| e-furuta | Furuta Shigenari (Oribe) | Furuta | infantry | regiment | 1,000 | 100 | 50 | furuta-shigenari | NS's figure for 古田重勝, same koku class |
| e-yoriai | 寄合衆: Togawa, Inoko, Funakoshi, the Sakuma, Okada, Hirano and others | Yoriai-shū | infantry | regiment | 1,000 | 100 | 50 | togawa-michiyasu | size a guess |
| e-kanamori | Kanamori Nagachika | Kanamori | infantry | battalion | 600 | 70 | 45 | kanamori-nagachika | half NS quota |
| e-arima-noriyori | Arima Noriyori | Arima N. | infantry | battalion | 300 | 45 | 35 | arima-noriyori | NS quota |
| e-wakebe | Wakebe Mitsuyoshi | Wakebe | infantry | battalion | 300 | 45 | 35 | wakebe-mitsuyoshi | NS quota |
| e-ikeda | Ikeda Terumasa (facing Nangū) | Ikeda | infantry | brigade | 6,500 | 370 | 90 | ikeda-terumasa | Goshono near Tarui: probably the east edge or off the map |
| e-asano | Asano Yoshinaga (facing Nangū) | Asano | infantry | brigade | 5,000 | 310 | 80 | asano-yoshinaga | Tarui–Nogami |
| e-yamauchi | Yamauchi Kazutoyo (facing Nangū) | Yamauchi | infantry | brigade | 2,600 | 195 | 65 | yamauchi-kazutoyo | reserve, Nogami |
| e-arima-toyouji | Arima Toyouji (facing Nangū) | Arima T. | infantry | regiment | 2,200 | 175 | 65 | arima-toyouji | reserve, Nogami |

East: **30 units, 68,750 men**. Of these, 52,450 are at Sekigahara (26
units) and 16,300 face Nangū (4 units) **[inferred: sums]**.

### 7.2 West

| id | Unit | Short label | Type | Echelon | Men | Frontage m | Depth m | Commander id | Note |
|---|---|---|---|---|---|---|---|---|---|
| w-shima | Shima Sakon, Ishida's front, behind the palisade | Shima | infantry | regiment | 1,000 | 100 | 50 | shima-sakon | split of 6,700 a guess |
| w-gamo | Gamō Yorisato, Ishida's front | Gamō | infantry | regiment | 1,000 | 100 | 50 | gamo-yorisato | |
| w-ishida | Ishida Mitsunari, main body (Sasao) | Ishida | infantry | brigade | 4,700 | 295 | 80 | ishida-mitsunari | the person rides with this unit |
| w-ishida-right | Oda Nobutaka, Itō Morimasa, Kishida Tadauji, the 黄母衣衆 and Osaka bow and gun men | Ishida right | infantry | regiment | 2,200 | 175 | 65 | oda-nobutaka | NS quotas 900 + 300 + 1,000 |
| w-toyohisa | Shimazu Toyohisa, Shimazu front | Toyohisa | infantry | battalion | 500 | 60 | 40 | shimazu-toyohisa | |
| w-yamada | Yamada Arinaga, Shimazu right | Yamada | infantry | battalion | 300 | 45 | 35 | yamada-arinaga | |
| w-yoshihiro | Shimazu Yoshihiro, main body (with Chōjuin Moriatsu) | Shimazu | infantry | regiment | 700 | 80 | 45 | shimazu-yoshihiro | 1,500 in all |
| w-konishi-1 | Konishi Yukinaga, front body | Konishi 1 | infantry | regiment | 1,000 | 100 | 50 | konishi-yukinaga | list 2,900 |
| w-konishi-2 | Konishi Yukinaga, main body | Konishi | infantry | regiment | 1,900 | 155 | 60 | konishi-yukinaga | |
| w-ukita-1 | Ukita front, first line (Akashi Teruzumi) | Akashi | infantry | brigade | 2,500 | 190 | 65 | akashi-teruzumi | 10,000 split 2,500 / 2,500 / 3,000 / 2,000 (NS: five 段) |
| w-ukita-2 | Ukita front, second line | Ukita 2 | infantry | brigade | 2,500 | 190 | 65 | akashi-teruzumi | |
| w-ukita-3 | Ukita Hideie, main body with his 550 guns | Ukita | infantry | brigade | 3,000 | 215 | 70 | ukita-hideie | |
| w-ukita-4 | Ukita rear | Ukita rear | infantry | regiment | 2,000 | 160 | 60 | ukita-hideie | |
| w-kawajiri | Kawajiri Hidenaga, Kasuya Takenori and others | Kawajiri | infantry | battalion | 660 | 75 | 45 | kawajiri-hidenaga | NS quotas |
| w-otani-front | Ōtani Yoshikatsu, Ōtani front | Ō. Yoshikatsu | infantry | battalion | 600 | 70 | 45 | otani-yoshikatsu | list 1,200 less the main 600 |
| w-kinoshita | Kinoshita Yoritsugu | Kinoshita | infantry | regiment | 700 | 80 | 45 | kinoshita-yoritsugu | list |
| w-hiratsuka | Hiratsuka Tamehiro | Hiratsuka | infantry | battalion | 360 | 50 | 35 | hiratsuka-tamehiro | NS quota |
| w-toda | Toda Katsushige | Toda | infantry | battalion | 500 | 60 | 40 | toda-katsushige | list |
| w-otani | Ōtani Yoshitsugu, main body of picked men, facing Matsuo | Ōtani | infantry | battalion | 600 | 70 | 45 | otani-yoshitsugu | NS image 0113; the person (in a palanquin) rides with this unit |
| w-wakisaka | Wakisaka Yasuharu | Wakisaka | infantry | regiment | 1,200 | 115 | 50 | wakisaka-yasuharu | turns |
| w-kutsuki | Kutsuki Mototsuna | Kutsuki | infantry | battalion | 600 | 70 | 45 | kutsuki-mototsuna | turns |
| w-ogawa | Ogawa Suketada | Ogawa | infantry | brigade | 2,500 | 190 | 65 | ogawa-suketada | turns |
| w-akaza | Akaza Naoyasu | Akaza | infantry | battalion | 600 | 70 | 45 | akaza-naoyasu | turns |
| w-kob-hiraoka | Kobayakawa, left head (Hiraoka Yorikatsu) | Hiraoka | infantry | regiment | 2,000 | 160 | 60 | hiraoka-yorikatsu | 8,000 split; turns |
| w-kob-inaba | Kobayakawa, right head (Inaba Masanari) | Inaba | infantry | regiment | 2,000 | 160 | 60 | inaba-masanari | turns |
| w-kob-matsuno | Kobayakawa, Matsuno Shigemoto | Matsuno | infantry | regiment | 1,000 | 100 | 50 | matsuno-shigemoto | stays put |
| w-kob-main | Kobayakawa Hideaki and his hatamoto | Kobayakawa | infantry | brigade | 3,000 | 215 | 70 | kobayakawa-hideaki | 朝野's hatamoto 3,000; turns |
| w-mori-1 | Mōri Hidemoto (Nangū) | Mōri | infantry | brigade | 4,500 | 285 | 80 | mori-hidemoto | Jesuit 12,000 less Kikkawa 3,000, in two blocks |
| w-mori-2 | Mōri Hidemoto, second block | Mōri 2 | infantry | brigade | 4,500 | 285 | 80 | mori-hidemoto | |
| w-kikkawa | Kikkawa Hiroie (with Fukuhara Hirotoshi) | Kikkawa | infantry | brigade | 3,000 | 215 | 70 | kikkawa-hiroie | 3,000 a guess |
| w-ankokuji | Ankokuji Ekei (Okagahana) | Ankokuji | infantry | regiment | 1,800 | 150 | 60 | ankokuji-ekei | NS quota |
| w-natsuka | Natsuka Masaie (Okagahana) | Natsuka | infantry | regiment | 1,000 | 100 | 50 | natsuka-masaie | list |
| w-chosokabe | Chōsokabe Morichika (Kurihara) | Chōsokabe | infantry | brigade | 5,000 | 310 | 80 | chosokabe-morichika | Shimazu letters |

West: **33 units, 59,420 men**. Of these, 26,720 are in Ishida's line
(19 units), 12,900 turn or stand by below Matsuo (8 units: Kobayakawa's
four and the four) and 19,800 are on Nangū and Kurihara (6 units)
**[inferred: sums]**.

Both sides: **63 units, 128,170 men**.

Not drawn: Hidetada (absent); the Ōgaki garrison and the East's Ōgaki
guard (off the map); Horio and Nakamura at Okayama; Hitotsuyanagi at
Nagamatsu.

### 7.3 Splitting, merging and changes of side

- **Ii and Tadayoshi's opening.** About 30 horsemen ride out of e-ii-1
  past e-fukushima-1 (NS image 0115). This could be a 30-man child unit
  for a few minutes, or simply a move of e-ii-1.
- **The Shimazu breakout.** Merge w-toyohisa, w-yamada and w-yoshihiro
  at the rout, then split them again in the breakout: Toyohisa's
  rearguard is destroyed near Utōzaka; Chōjuin's party is destroyed at
  Makita; Yoshihiro's c. 80–300 leave by the Ise road. Ii and Tadayoshi
  follow as a pursuit group.
- **Ōtani.** w-hiratsuka and w-toda turn from the front onto Kobayakawa;
  all five Ōtani units are destroyed after the four turn.
- **Kobayakawa and the four.** Side switches at the moment they attack.
  w-kob-matsuno stays formed (or "gone" towards Sawayama in the
  afternoon).
- **Ishida, Konishi, Ukita** routed in the order NS gives: Konishi, then
  Ukita, then Ishida.
- **The Nangū group** goes "gone": Ankokuji, Natsuka and Chōsokabe south
  to Ise; Mōri and Kikkawa west to Ōmi. Ikeda and Asano move up behind
  Natsuka and Chōsokabe.
- **The Shiramine variant** needs no new units, only other positions:
  the West's main body bunched at Yamanaka, Kobayakawa and the four on
  the knoll in front of Matsuo, Ōtani forward.

---

## 8. What the map has to choose

1. **Army sizes.** Recommend the 1600-list figures of §7: East 68,750
   (52,450 at Sekigahara), West 59,420. Give NS's traditional figures in
   the about-text and say where they come from: East 74,000 (89,000 with
   the Nangū guard), West 82,000, Kobayakawa 15,600, all koku × 3/100.
   Mention Shiramine's minimum (the main West line under 18,000).
2. **Ukita's size.** 10,000 (recommended; his Toyotomi maximum), 17,220
   (NS) or under 3,000 (Shiramine 2026). This one choice changes the
   picture of the centre most.
3. **Ieyasu's body.** 20,000 (recommended) or NS's 30,000.
4. **Deployment.** The traditional crescent (NS map, Edo "group A" maps)
   or Shiramine's Yamanaka bunching. Recommend the traditional layout,
   which every visitor knows, with Shiramine's as a text note or second
   layer (topography and chronology notes decide).
5. **Kobayakawa's position.** Matsuo summit (traditional) or the foot
   and knoll (Shiramine; the lidar work). Recommend the summit until he
   moves, noting the alternative.
6. **Time of the turn.** About noon (NS; Kasaya) or at the start, about
   10:00 (Shiramine). Recommend noon for the main layer.
7. **The warning shot.** Show it as a legend only (an Edo story), if at
   all.
8. **Akashi.** In front of Ukita (traditional), or apart near Kobayakawa
   (the Jesuit letter, Shiramine). Recommend the traditional layout, with
   a note.
9. **Side colour of the turncoats.** West colour until they attack, then
   East. The about-text should say Kobayakawa and Wakisaka had agreed in
   advance.
10. **Mōri on Nangū.** Recommend showing them formed all day and then
    gone, with Kikkawa's unit in front blocking Hidemoto. The summit
    position is traditional; the lidar work suggests the north foot.
11. **Units facing Nangū** (Ikeda, Asano, Yamauchi, Arima): include them
    if the map reaches Tarui; otherwise list them in the text.
12. **Doubtful presences**: Terasawa, and Tsutsui at the front. Recommend
    drawing both, flagged as doubted.
13. **Furuta.** Label as Furuta Shigenari (Oribe), not Shigekatsu.
14. **Losses.** West about 8,000 (NS); East not recorded (3,700 in a late
    compilation).
