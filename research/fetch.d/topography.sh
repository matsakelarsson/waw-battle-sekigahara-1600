#!/bin/sh
# --- Topography (notes/topography.md): the ground of 21 October 1600 (Keichō 5,
# 9th month, 15th day), the Sekigahara valley from the Fujikawa to Nangūsan and
# Momokubariyama, with Tarui, Kurihara and Makita at the edges. Japanese and
# English Wikipedia articles on the battle, the hills, the roads, the post
# stations and the Fuwa barrier; the Sekigahara town tourist maps and Gifu
# prefecture's papers on the battlefield; the Agency for Cultural Affairs
# entry for the national historic site; two articles on the revisionist
# (Shiramine) placement of the Western army; Gifu prefecture's and the town's
# pages for each camp-site marker, with its position; Commons photographs and
# Wikidata items of the sites; GSI's terms of use and tile list;
# GSI point heights for the summits and camp sites (elevation API, DEM5A where
# it reaches); old maps and aerial photographs as map tiles (今昔マップ on the
# web: the 1:20,000 sheets of 1888-1909; GSI aerial photographs of 1961-69;
# GSI's Meiji lowland layer); OpenStreetMap extracts from Overpass
# (queries/osm-*.overpassql); the Fuwa barrier study of 2026.
# The elevation grid itself (GSI DEM5A tiles) is built elsewhere, not here.
# Skips files already present unless REFETCH=1; stops on the first failure,
# except map tiles, where a 404 only means the sheet does not reach that tile
# (each set's missing tiles are listed in topo-tiles/<set>/missing.txt).
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads
UA="battle-map-research/1.0"
topo_src() { # topo_src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  mkdir -p "$(dirname "downloads/$1")"
  curl -fsSL --retry 3 --retry-delay 20 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
}
# HTML to plain text beside it (same name, .txt), for grep and quoting.
topo_text() { # topo_text <file.html>
  [ -s "downloads/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
t = open(sys.argv[1], encoding="utf-8", errors="replace").read()
t = re.sub(r"(?s)<(script|style).*?</\1>", "", t)
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n\n", t))' "downloads/$1" "downloads/${1%.html}.txt"
}
# PDF to plain text beside it (same name, .txt).
topo_pdf() { # topo_pdf <file.pdf> <url>
  topo_src "$1" "$2"
  [ -s "downloads/${1%.pdf}.txt" ] && [ -z "$REFETCH" ] && return 0
  pdftotext -layout "downloads/$1" "downloads/${1%.pdf}.txt"
}
urlq() { python3 -I -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1]))' "$1"; }

# Wikipedia, Japanese (raw wikitext): the battle, the town and its neighbours,
# the hills, the roads and post stations, the barrier, the shrine, the rivers,
# the modern works, and the commanders whose articles place a camp, grave or
# monument in the valley.
for t in 関ヶ原の戦い 関ケ原町 垂井町 養老町 不破郡 松尾山_\(岐阜県\) 南宮山 笹尾山 桃配山 伊吹山 \
  不破関 関ヶ原宿 今須宿 垂井宿 中山道 北国脇往還 南宮大社 菩提山城 玉城_\(美濃国\) 大垣城 \
  藤古川 相川_\(岐阜県\) 牧田川 杭瀬川 首塚 青野原の戦い 壬申の乱 岐阜関ケ原古戦場記念館 \
  関ケ原駅 東海道本線 東海道新幹線 名神高速道路 関ヶ原インターチェンジ 国道21号 国道365号 \
  大谷吉継 島津豊久 島津義弘 小早川秀秋 吉川広家 毛利秀元 長宗我部盛親 安国寺恵瓊 竹中重門 \
  松平忠吉 京極高知 石田三成 島清興 \
  北国街道_\(近江\) 不破関資料館 関ケ原町歴史民俗学習館 関ヶ原本戦の配置 島津の退き口; do
  f=$(echo "$t" | tr -d '()\\')
  [ -s "downloads/topo-wp-ja-$f.wikitext" ] && [ -z "$REFETCH" ] && continue
  topo_src "topo-wp-ja-$f.wikitext" "https://ja.wikipedia.org/w/index.php?title=$(urlq "$(echo "$t" | tr -d '\\')")&action=raw"
  sleep 1
done
# Wikipedia, English.
for t in Battle_of_Sekigahara Sekigahara Sekigahara-juku Imasu-juku Tarui-juku Tarui \
  Nang%C5%AB_Taisha Mount_Ibuki Sekigahara_Station Gifu_Sekigahara_Battlefield_Memorial_Museum; do
  f="topo-wp-en-$(echo "$t" | sed 's/%C5%AB/u/' | tr -d '(),').wikitext"
  [ -s "downloads/$f" ] && [ -z "$REFETCH" ] && continue
  topo_src "$f" "https://en.wikipedia.org/w/index.php?title=$t&action=raw"
  sleep 1
done

# Sekigahara town tourist association (せきがはら観光サイト): the printed
# battlefield maps; Gifu prefecture: papers on the battlefield and the museum
# (the Kamiya Michikazu exhibition on how the camp sites were fixed in the
# Meiji era, and others); the Agency for Cultural Affairs heritage entry for
# the national historic site 関ヶ原古戦場 附 徳川家康最初陣地・最後陣地.
topo_pdf topo-sekigahara1600-map-a.pdf "https://www.sekigahara1600.com/download/file/20200109155315.pdf"
topo_pdf topo-sekigahara1600-map-b.pdf "https://www.sekigahara1600.com/download/file/20200109155213.pdf"
for n in 483532 484126 164389; do
  topo_pdf "topo-gifu-pref-$n.pdf" "https://www.pref.gifu.lg.jp/uploaded/attachment/$n.pdf"
done
topo_src topo-bunka-172115.html "https://online.bunka.go.jp/db/heritages/detail/172115"
topo_text topo-bunka-172115.html

# The camp-site markers (陣跡) and monuments: Gifu prefecture's tourist pages,
# one per marker, each with the marker's position in its map link (q=lat,lon);
# the town's own spot pages for a few of them (map centre !2d lon !3d lat);
# the town's Jinshin war map, which places 自害峯 (Jigaimine) at Fujishita.
for n in 6713 6714 6715 6718 6719 6720 6721 6722 6723 6724 6725 6726 6727 6728 \
  6729 6730 6731 6734 6780 6812 6815 6816 6820 6823 6824 6825 6828 6829 6859 \
  6864 6867 6868 6869 6870 6871 6872 6873 6875 6877 6879; do
  [ -s "downloads/topo-kankou-gifu-$n.html" ] && [ -z "$REFETCH" ] && continue
  topo_src "topo-kankou-gifu-$n.html" "https://www.kankou-gifu.jp/spot/detail_$n.html"
  sleep 1
done
python3 -I -c '
import re, sys, glob, html
out = []
for f in sorted(glob.glob("downloads/topo-kankou-gifu-*.html")):
    t = open(f, encoding="utf-8", errors="replace").read()
    q = re.search(r"q=(3[45]\.\d+),(13[67]\.\d+)", t)
    ti = re.search(r"<title>(.*?)</title>", t, re.S)
    ti = html.unescape(ti.group(1)).split("｜")[0].strip() if ti else ""
    out.append("\t".join([f.split("-")[-1][:-5], q.group(2) if q else "", q.group(1) if q else "", ti]))
open("downloads/topo-kankou-gifu-positions.tsv", "w").write("id\tlon\tlat\ttitle\n" + "\n".join(out) + "\n")'
echo downloads/topo-kankou-gifu-positions.tsv
for n in shimasakonjinato hiratsukatamehirohi wakisakayasuharujinato hondatadakatsujinato \
  yamauchikazutoyojinato kaisenchi; do
  [ -s "downloads/topo-sekigahara1600-spot-$n.html" ] && [ -z "$REFETCH" ] && continue
  topo_src "topo-sekigahara1600-spot-$n.html" "https://www.sekigahara1600.com/spot/$n.html"
  sleep 1
done
topo_pdf topo-sekigahara1600-map-c.pdf "https://www.sekigahara1600.com/download/file/20200109155337.pdf"
# Wikimedia Commons: the geotagged photographs of the camp-site markers.
topo_src topo-commons-positions.json "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=200&gsrsearch=intitle%3A%22Position%22+intitle%3A%22Site+of%22&prop=coordinates&colimit=max"
# Wikidata: items within 12 km of the valley (queries/wikidata-sites.sparql).
if [ ! -s downloads/topo-wikidata-sites.json ] || [ -n "$REFETCH" ]; then
  curl -fsS --retry 3 --retry-delay 20 -A "$UA" -H "Accept: application/sparql-results+json" \
    --data-urlencode "query@queries/wikidata-sites.sparql" https://query.wikidata.org/sparql \
    -o downloads/topo-wikidata-sites.json || { echo "fetch failed: Wikidata" >&2; exit 1; }
  [ -s downloads/topo-wikidata-sites.json ] || { echo "fetch gave nothing: Wikidata" >&2; exit 1; }
  echo downloads/topo-wikidata-sites.json
fi

# The revisionist placement (Shiramine Jun; Takahashi Yōsuke): two press pieces
# that summarise it. (Koike's 2026 Waseda paper on how the deployment was
# pictured answers scripts with 403, so it is not fetched.)
topo_src topo-gendai-160532.html "https://gendai.media/articles/-/160532"
topo_src topo-agora-231127082504.html "https://agora-web.jp/archives/231127082504.html"
for f in topo-gendai-160532 topo-agora-231127082504; do topo_text "$f.html"; done

# The Fuwa barrier: M. Nakai, "もう一つの不破「関」――小関をめぐって",
# Ritsumeikan bungaku 696 (2026), on the barrier's earthworks and the second
# barrier (小関) on the Hokkoku road; Gifu prefectural museum note on the
# site's protection.
topo_pdf topo-nakai-2026-fuwa-koseki.pdf "https://www.ritsumei.ac.jp/acd/cg/lt/rb/696/696PDF/nakai.pdf"
topo_pdf topo-gifu-kenpaku-fuwa.pdf "https://www.gifu-kenpaku.jp/wp-content/uploads/2025/03/0111%E4%B8%8D%E7%A0%B4%E9%96%A2%E8%B7%A1%E3%81%AE%E4%BF%9D%E8%AD%B7.pdf"

# GSI: terms of use (地理院タイル / 測量法), and the tile list with each set's
# source, period and attribution.
topo_src topo-gsi-terms.html "https://www.gsi.go.jp/kikakuchousei/kikakuchousei40182.html"
topo_src topo-gsi-tile-list.html "https://maps.gsi.go.jp/development/ichiran.html"
topo_src topo-gsi-meiji-lowland-legend.html "https://www.gsi.go.jp/bousaichiri/lc_meiji_00001.html"
for f in topo-gsi-terms topo-gsi-tile-list topo-gsi-meiji-lowland-legend; do topo_text "$f.html"; done

# OpenStreetMap extracts from Overpass, one per file in queries/, tried on three
# servers in turn, with backoff when all are busy.
for q in osm-named osm-water osm-roads osm-modern osm-landcover; do
  head -c 1 "downloads/topo-$q.json" 2>/dev/null | grep -q "{" && [ -z "$REFETCH" ] && continue
  wait=15
  for round in 1 2 3 4 5; do
    for ep in https://overpass-api.de/api/interpreter https://overpass.kumi.systems/api/interpreter https://overpass.private.coffee/api/interpreter; do
      curl -s -A "$UA" --data-urlencode "data@queries/$q.overpassql" "$ep" -o "downloads/topo-$q.json" || true
      head -c 1 "downloads/topo-$q.json" 2>/dev/null | grep -q '{' && break 2
      rm -f "downloads/topo-$q.json"
    done
    sleep $wait; wait=$((wait * 2))
  done
  [ -f "downloads/topo-$q.json" ] || { echo "Overpass gave no answer for queries/$q.overpassql" >&2; exit 1; }
  echo "downloads/topo-$q.json"
done

# Map tiles (z15: x 28799-28815, y 12934-12945, about 136.40-136.58 E,
# 35.30-35.41 N; z16 over the view: x 57604-57625, y 25872-25885).
# 今昔マップ tiles count y from the south (TMS). Each 1:20,000 set covers only
# its own side of the frame, so it is asked only there.
#  omi-2man      今昔マップ 近江: 1:20,000 仮製地形図 of 1891-1909 (west: Imasu to Sekigahara)
#  chukyo-2man   今昔マップ 中京圏: 1:20,000 sheets of 1888-1898 (east: Nogami, Tarui, Nangū)
#  ort_old10     GSI aerial photographs 1961-69 (地理院タイル 空中写真 1961～1969年)
#  swale         GSI 明治期の低湿地: paddy, wet paddy, marsh, waste and water from the
#                Meiji maps, digitised (only where GSI mapped it)
topo_tile() { # topo_tile <set> <z> <x> <y> <url>; a 404 is noted, not fatal
  f="downloads/topo-tiles/$1/$2/$3/$4.${5##*.}"
  [ -s "$f" ] && [ -z "$REFETCH" ] && return 0
  grep -qx "$2/$3/$4" "downloads/topo-tiles/$1/missing.txt" 2>/dev/null && [ -z "$REFETCH" ] && return 0
  mkdir -p "$(dirname "$f")"
  code=$(curl -sSL --retry 3 --retry-delay 20 -A "$UA" -o "$f" -w '%{http_code}' "$5") || { echo "fetch failed: $5" >&2; exit 1; }
  case $code in
    200) [ -s "$f" ] || { echo "fetch gave nothing: $5" >&2; exit 1; } ;;
    404) rm -f "$f"; echo "$2/$3/$4" >> "downloads/topo-tiles/$1/missing.txt" ;;
    *) rm -f "$f"; echo "fetch failed ($code): $5" >&2; exit 1 ;;
  esac
}
topo_tiles() { # topo_tiles <set> <z> <x0> <x1> <y0> <y1> <url pattern with X Y Z T (T = TMS y)>
  mkdir -p "downloads/topo-tiles/$1"
  n=0
  x=$3; while [ "$x" -le "$4" ]; do
    y=$5; while [ "$y" -le "$6" ]; do
      t=$(( (1 << $2) - 1 - y ))
      topo_tile "$1" "$2" "$x" "$y" "$(echo "$7" | sed "s/{z}/$2/; s/{x}/$x/; s/{y}/$y/; s/{t}/$t/")"
      n=$((n + 1)); y=$((y + 1))
    done
    x=$((x + 1))
  done
  echo "downloads/topo-tiles/$1/$2 ($n tiles asked)"
}
KT=https://ktgis.net/kjmapw/kjtilemap
GSI=https://cyberjapandata.gsi.go.jp/xyz
topo_tiles omi-2man 15 28799 28808 12934 12945 "$KT/omi/2man/{z}/{x}/{t}.png"
topo_tiles chukyo-2man 15 28806 28815 12934 12945 "$KT/chukyo/2man/{z}/{x}/{t}.png"
topo_tiles ort_old10 15 28799 28815 12934 12945 "$GSI/ort_old10/{z}/{x}/{y}.png"
topo_tiles swale 15 28799 28815 12934 12945 "$GSI/swale/{z}/{x}/{y}.png"
topo_tiles omi-2man 16 57604 57617 25872 25885 "$KT/omi/2man/{z}/{x}/{t}.png"
topo_tiles chukyo-2man 16 57612 57625 25872 25885 "$KT/chukyo/2man/{z}/{x}/{t}.png"
topo_tiles ort_old10 16 57606 57622 25874 25884 "$GSI/ort_old10/{z}/{x}/{y}.png"

# GSI point heights (elevation API: DEM5A where surveyed, else DEM10B) for the
# places in notes/sites.json, one JSON per place, into topo-gsi-heights/.
[ -s notes/sites.json ] || { echo "notes/sites.json is missing" >&2; exit 1; }
python3 -I -c '
import json, sys
for s in json.load(open(sys.argv[1]))["sites"]:
    print(s["id"], s["lon"], s["lat"])' notes/sites.json | while read -r id lon lat; do
  [ -s "downloads/topo-gsi-heights/$id.json" ] && [ -z "$REFETCH" ] && continue
  topo_src "topo-gsi-heights/$id.json" "https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php?lon=$lon&lat=$lat&outtype=JSON"
  sleep 0.3
done
