#!/bin/sh
# --- Chronology and the hour (notes/chronology.md, notes/time-of-day.md): the
# accounts of the campaign's last two days and of the battle, and the
# Japanese hours. Fetches:
# - The Army General Staff's Nihon senshi, Sekigahara-eki (1893; the 1911
#   printing of the NDL Digital Collections, pid 771074 main text, 771072
#   documents, 771073 supplementary tales), as the OCR text of the NDL's
#   Next Digital Library (lab.ndl.go.jp), one page per block.
# - Shiramine Jun's papers in the Beppu University repository (PDF, and
#   pdftotext beside them): the re-examination (2008), the deployment maps
#   (2013), the "musket fire at Matsuo" as fiction (parts 1 and 2), the Jesuit
#   reports (parts 1 and 2), the deployment at Yamanaka (2016), Takahashi
#   Yosuke's new theory (2016), the diaries of Kyoto courtiers (parts 1 and
#   2), how to see the battle (2015), "yama e toriage soro" (2025), Ukita
#   Hideie's battle.
# - Modern essays on the web: Takahashi Yosuke (gendai.media, 2 articles),
#   Kawai Atsushi (nippon.com), Goza Yuichi and Ando Yuichiro (president.jp).
# - Murdoch, A History of Japan vol. 2 (1903), archive.org OCR.
# - The US National Park Service's three Sekigahara articles.
# - Japanese and English Wikipedia: the battle, the run-up, the people, the
#   hours (plain text through the API, and wikitext for the references).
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
}
# HTML to plain text beside it (same name, .txt), for grep and quoting.
src_text() { # src_text <file.html>
  [ -s "downloads/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
t = open(sys.argv[1], encoding="utf-8", errors="replace").read()
t = re.sub(r"(?s)<(script|style).*?</\1>", "", t)
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>|</td>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n\n", t))' "downloads/$1" "downloads/${1%.html}.txt"
  echo "downloads/${1%.html}.txt"
}
# PDF to plain text beside it (same name, .txt), reading order, no layout.
pdf_text() { # pdf_text <file.pdf>
  [ -s "downloads/${1%.pdf}.txt" ] && [ -z "$REFETCH" ] && return 0
  pdftotext -q -enc UTF-8 "downloads/$1" "downloads/${1%.pdf}.txt"
  echo "downloads/${1%.pdf}.txt"
}
# Wikipedia plain text (JSON) through the API, and the wikitext.
wp() { # wp <lang> <file stem> <title>
  e=$(python3 -I -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1]))' "$3")
  if [ ! -s "downloads/wp$1-$2.json" ] || [ -n "$REFETCH" ]; then
    src "wp$1-$2.json" "https://$1.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$e"
    sleep 8 # Wikipedia limits the request rate
  fi
  if [ ! -s "downloads/wp$1-$2.wikitext" ] || [ -n "$REFETCH" ]; then
    src "wp$1-$2.wikitext" "https://$1.wikipedia.org/w/index.php?title=$e&action=raw"
    sleep 8
  fi
  # The extract as plain text beside it.
  [ -s "downloads/wp$1-$2.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, json
p = json.load(open(sys.argv[1]))["query"]["pages"][0]
open(sys.argv[2], "w").write(p.get("extract") or "")' "downloads/wp$1-$2.json" "downloads/wp$1-$2.txt"
}
# NDL Next Digital Library OCR (JSON) of a digitised book, and a text file
# with one "=== image NNNN" block per scanned image (two printed pages).
ndl() { # ndl <file stem> <pid>
  src "$1.json" "https://lab.ndl.go.jp/dl/api/book/fulltext-json/$2"
  [ -s "downloads/$1.txt" ] && [ -z "$REFETCH" ] && return 0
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
ia() { # ia <file> <archive.org identifier>: the item's OCR text
  src "$1" "https://archive.org/download/$2/$2_djvu.txt"
}

# Nihon senshi, Sekigahara-eki (Army General Staff, 1893; 1911 printing).
ndl chron-nihonsenshi-honpen 771074   # main text; part 5 "honsen", pp. 169-218 (images 0096-0121)
ndl chron-nihonsenshi-monjo 771072    # documents (letters)
ndl chron-nihonsenshi-hoden 771073    # supplementary tales

# Shiramine Jun, Beppu University repository.
B=https://beppu-u.repo.nii.ac.jp/record
for r in \
  "2001607 KJ00005180087 saikento-2008" \
  "2001668 gk01504 fujinzu-2013" \
  "2000750 dk05406 toideppo-1" \
  "2001667 gk01503 toideppo-2" \
  "2001683 gk01703 jesuit-1" \
  "2002264 sg04510 jesuit-2" \
  "2002278 sg04610 yamanaka-2016" \
  "2002277 sg04609 takahashi-2016" \
  "2000794 dk05710 diaries-1" \
  "2002289 sg04607 diaries-2" \
  "2002243 sg04303 toraekata-2015" \
  "2003930 ar02504 yamae-2025" \
  "2006199 ks02802 ukita"; do
  set -- $r
  src "chron-shiramine-$3.pdf" "$B/$1/files/$2.pdf"
  pdf_text "chron-shiramine-$3.pdf"
  sleep 2
done

# Modern essays.
src chron-takahashi-gendai-160526.html "https://gendai.media/articles/-/160526"
src_text chron-takahashi-gendai-160526.html
src chron-takahashi-gendai-160537.html "https://gendai.media/articles/-/160537"
src_text chron-takahashi-gendai-160537.html
src chron-kawai-nippon-1084.html "https://www.nippon.com/ja/articles/print/1084"
src_text chron-kawai-nippon-1084.html
for p in 1 2 3 4; do
  src "chron-goza-president-75298-$p.html" "https://president.jp/articles/-/75298?page=$p"
  src_text "chron-goza-president-75298-$p.html"
done
src chron-ando-president-63624.html "https://president.jp/articles/-/63624"
src_text chron-ando-president-63624.html

# Murdoch, A History of Japan, vol. 2 (1903).
ia chron-murdoch-1903-v2.txt historyofjapan02murd

# US National Park Service (articles World at War cites).
for p in battle-of-sekigahara sekigahara-timeline sekigahara-campaign; do
  src "chron-nps-$p.html" "https://www.nps.gov/articles/000/$p.htm"
  src_text "chron-nps-$p.html"
done

# Japanese Wikipedia.
for t in \
  "sekigahara 関ヶ原の戦い" "haichi 関ヶ原本戦の配置" "noki-guchi 島津の退き口" \
  "kobayakawa 小早川秀秋" "otani 大谷吉継" "ishida 石田三成" "kuisegawa 杭瀬川の戦い" \
  "shima-sakon 島清興" "toyohisa 島津豊久" "yoshihiro 島津義弘" "ii 井伊直政" \
  "kikkawa 吉川広家" "ukita 宇喜多秀家" "hiratsuka 平塚為広" "toda 戸田勝成" \
  "tadayoshi 松平忠吉" "hidemoto 毛利秀元" "wakisaka 脇坂安治" "gamo 蒲生頼郷" \
  "konishi 小西行長" "todo 藤堂高虎" "fukushima 福島正則" \
  "jikoku 時刻" "wadokei 和時計" "senmyoreki 宣明暦"; do
  set -- $t
  wp ja "$1" "$2"
done
# English Wikipedia.
for t in Battle_of_Sekigahara Kobayakawa_Hideaki Ōtani_Yoshitsugu Shimazu_Yoshihiro Shima_Sakon Ii_Naomasa Shimazu_Toyohisa Kikkawa_Hiroie Japanese_clock; do
  wp en "$(echo "$t" | sed 's/Ō/O/')" "$t"
done
