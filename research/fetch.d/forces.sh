#!/bin/sh
# --- Forces and people (notes/forces.md, notes/people.md): the General Staff's
# Nihon senshi, Sekigahara volume (日本戦史 関原役; first edition 1893, here the
# NDL copy of the 1911 third edition) as NDL Lab's OCR text of the main volume
# and the tables volume, with the page images of its troop tables (附記 第三章
# 兵数, pp. 385-393); Shiramine Jun's papers on the battle in the Beppu
# University repository (strengths, the revised deployment, the "warning
# shot", the Jesuit reports, Ukita's battle, the Fukushima head register, the
# Ōzeki order of battle, the Meckel legend); Murdoch's History of Japan II
# (1903) as Internet Archive OCR; the US National Park Service's two articles;
# English and Japanese Wikipedia (plain text through the API, and wikitext for
# tables and references) on the battle, its commanders and the sonae of 1600.
# Files fetch.d/chronology.sh also uses keep its names (chron-*, wpja-*,
# wpen-*); fetching them here too lets either block run alone. The Nihon senshi
# page images come last, as NDL's image server is often busy (503).
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads
UA="battle-map-research/1.0"
src() { # src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
  FETCHED=1
}
pdf() { # pdf <file.pdf> <url>: the PDF, and its text beside it (.txt)
  src "$1" "$2"
  if [ -s "downloads/${1%.pdf}.txt" ] && [ -z "$REFETCH" ]; then return 0; fi
  pdftotext -enc UTF-8 "downloads/$1" "downloads/${1%.pdf}.txt"
  echo "downloads/${1%.pdf}.txt"
}
urlq() { python3 -I -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1]))' "$1"; }

ndl() { # ndl <file stem> <pid>: NDL Lab OCR (JSON), and a text file with one
  # "=== image NNNN" block per scanned image (two printed pages)
  src "$1.json" "https://lab.ndl.go.jp/dl/api/book/fulltext-json/$2"
  if [ -s "downloads/$1.txt" ] && [ -z "$REFETCH" ]; then return 0; fi
  python3 -I -c '
import sys, json
d = json.load(open(sys.argv[1]))["list"]
d.sort(key=lambda x: x["page"])
out = []
for x in d:
    out.append("=== image %04d" % x["page"])
    out.append(x.get("contents") or "")
open(sys.argv[2], "w").write("\n".join(out))' "downloads/$1.json" "downloads/$1.txt"
  echo "downloads/$1.txt"
}
iiif() { # iiif <file> <pid> <image no.> <width,height>: an NDL page image
  src "$1" "https://dl.ndl.go.jp/api/iiif/$2/R000$3/full/$4/0/default.jpg"
  sleep 2
}

# Nihon senshi, Sekigahara (参謀本部編『日本戦史 関原役』, 1893; NDL holds the
# 1911 third printing). 771074 is the main text (本編: 第五篇 本戦 = images
# 0096-0121; 附記 兵器/兵数 = images 0200-0208): the same file as
# fetch.d/chronology.sh. 771071 is the tables and maps volume (附表・附図);
# image 0029 is the south-west sheet of the battle map 關原本戰之圖 with its
# legend. The tables of 附記 第三章 兵数 (pp. 385-393) OCR badly, so their page
# images are fetched too (at the end of this block).
ndl chron-nihonsenshi-honpen 771074
ndl forces-nihonsenshi-fuhyo 771071

# Shiramine Jun (白峰旬), Beppu University repository; the first five only here.
B=https://beppu-u.repo.nii.ac.jp/record
pdf forces-shiramine-heiryoku-2025.pdf "$B/2005344/files/ks02705.pdf"     # 諸将の軍役人数（兵力数）についての予察的考察 (国史纂集 27)
pdf forces-shiramine-otani-nangu-2025.pdf "$B/2005343/files/ks02704.pdf"  # 大谷吉継の南宮山下布陣説について (国史纂集 27)
pdf forces-shiramine-kubicho-2016.pdf "$B/2002290/files/sg04608.pdf"      # 『関原首帳（福島家）』について (史学論叢 46)
pdf forces-shiramine-jindatesho-2022.pdf "$B/2002367/files/sg05209.pdf"   # 関ヶ原の戦いの陣立書(「大関家文書」) (史学論叢 52)
pdf forces-shiramine-meckel-2022.pdf "$B/2002364/files/sg05206.pdf"       # メッケル少佐の関ヶ原視察とメッケル伝説 (史学論叢 52)
# The same files as fetch.d/chronology.sh: the re-examination (2008, a scan
# without a text layer), the deployment maps (2013), the "warning shot" (2013,
# two parts), the Jesuit reports (two parts), the revised deployment at
# Yamanaka (2016), Takahashi's theory (2016), the diaries part 2, how to see
# the battle (2013), "yama e toriage" (2025), Ukita's battle (2026).
for r in "2001607 KJ00005180087 saikento-2008" "2001668 gk01504 fujinzu-2013" \
  "2000750 dk05406 toideppo-1" "2001667 gk01503 toideppo-2" "2001683 gk01703 jesuit-1" \
  "2002264 sg04510 jesuit-2" "2002278 sg04610 yamanaka-2016" "2002277 sg04609 takahashi-2016" \
  "2002289 sg04607 diaries-2" "2002243 sg04303 toraekata-2015" "2003930 ar02504 yamae-2025" \
  "2006199 ks02802 ukita"; do
  set -- $r
  pdf "chron-shiramine-$3.pdf" "$B/$1/files/$2.pdf"
done

# Murdoch, A History of Japan II (1903), Internet Archive OCR (ch. XIII-XIV);
# the US National Park Service's articles. The same files as chronology.sh.
src chron-murdoch-1903-v2.txt "https://archive.org/download/historyofjapan02murd/historyofjapan02murd_djvu.txt"
for p in battle-of-sekigahara sekigahara-timeline; do
  src "chron-nps-$p.html" "https://www.nps.gov/articles/000/$p.htm"
done

# Wikipedia: plain text (API extracts) and wikitext. Pages chronology.sh also
# fetches keep its names (wpja-<stem>, wpen-<stem>); the rest are forces-wp-*.
wp() { # wp <file stem> <lang> <title>
  q=$(urlq "$3")
  FETCHED=
  src "$1.json" "https://$2.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$q"
  [ -z "$FETCHED" ] || sleep 20 # Wikipedia limits the request rate (429)
  FETCHED=
  src "$1.wikitext" "https://$2.wikipedia.org/w/index.php?title=$q&action=raw"
  [ -z "$FETCHED" ] || sleep 20
}
for t in "sekigahara 関ヶ原の戦い" "haichi 関ヶ原本戦の配置" "noki-guchi 島津の退き口" \
  "kobayakawa 小早川秀秋" "otani 大谷吉継" "ishida 石田三成" "kuisegawa 杭瀬川の戦い" \
  "shima-sakon 島清興" "toyohisa 島津豊久" "yoshihiro 島津義弘" "ii 井伊直政" \
  "kikkawa 吉川広家" "ukita 宇喜多秀家" "hiratsuka 平塚為広" "toda 戸田勝成" \
  "tadayoshi 松平忠吉" "hidemoto 毛利秀元" "wakisaka 脇坂安治" "gamo 蒲生頼郷" \
  "konishi 小西行長" "todo 藤堂高虎" "fukushima 福島正則"; do
  set -- $t
  wp "wpja-$1" ja "$2"
done
for t in Battle_of_Sekigahara Kobayakawa_Hideaki Ōtani_Yoshitsugu Shimazu_Yoshihiro Shima_Sakon \
  Ii_Naomasa Shimazu_Toyohisa Kikkawa_Hiroie; do
  wp "wpen-$(echo "$t" | sed 's/Ō/O/')" en "$t"
done
# Japanese Wikipedia on the other commanders and the people named in the notes,
# and on the sonae (備), ashigaru (足軽), camp curtains (陣幕) and Ii's red
# armour (赤備え).
for t in 徳川家康 大谷吉治 木下頼継 湯浅五助 長寿院盛淳 山田有栄 明石全登 河尻秀長 糟屋武則 蒲生郷舎 \
  福原広俊 本多忠勝 黒田長政 朽木元綱 小川祐忠 赤座直保 安国寺恵瓊 長宗我部盛親 長束正家 奥平貞治 \
  松野重元 備 足軽 陣幕 赤備え; do
  wp "forces-wp-ja-$t" ja "$t"
done

# Nihon senshi page images (NDL IIIF): the troop tables of 附記 第三章 兵数
# (image 0205: pp. 386-387, 0206: 388-389, 0207: 390-391, 0208: 392-393) and
# the south-west sheet of the battle map with its legend (771071, image 0029).
for f in 0205 0206 0207 0208; do
  iiif "forces-ns-771074-$f.jpg" 771074 "$f" full
done
iiif forces-ns-771071-0029.jpg 771071 0029 5069,3269
