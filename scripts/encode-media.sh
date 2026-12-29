#!/usr/bin/env bash
# Encode raw portfolio media (assets/portfolio/, gitignored) into web-ready
# files under public/media/<slug>/. Budgets: see tasks/plan.md "Media budgets".
#
#   scripts/encode-media.sh            # encode anything missing
#   FORCE=1 scripts/encode-media.sh    # re-encode everything
#
# Needs: ffmpeg, ffprobe, cwebp, sips (macOS).
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=assets/portfolio
OUT=public/media
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT

# Short edge -> 720 px (portrait or landscape), never upscale
SCALE720="scale='if(gt(iw,ih),-2,min(720,iw))':'if(gt(iw,ih),min(720,ih),-2)'"

skip() { [[ -z ${FORCE:-} && -f $1 ]]; }
say()  { printf '  %-55s %s\n' "$1" "$(du -h "$1" | cut -f1)"; }

# Video frame at time $2 -> WebP $3
frame() {
  ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 -vf "$SCALE720" -q:v 2 "$TMP/f.jpg"
  cwebp -quiet -q 78 "$TMP/f.jpg" -o "$3"
}

# img <source> <slug> <name>  ->  <name>.webp (1600 long edge) + <name>-800.webp
img() {
  local src="$SRC/$1" dir="$OUT/$2" name=$3 w h
  mkdir -p "$dir"
  skip "$dir/$name.webp" && return
  read -r w h < <(sips -g pixelWidth -g pixelHeight "$src" | awk '/pixel/{printf "%s ", $2} END{print ""}')
  for spec in 1600:80: 800:78:-800; do
    IFS=: read -r size q suffix <<<"$spec"
    if (( w >= h )); then r="$size 0"; else r="0 $size"; fi
    # shellcheck disable=SC2086
    cwebp -quiet -mt -q "$q" -resize $r "$src" -o "$dir/$name$suffix.webp"
  done
  say "$dir/$name.webp"
}

# vid <source> <slug> <name>  ->  <name>.mp4 (720p, audio kept) + <name>.webp poster
vid() {
  local src="$SRC/$1" dir="$OUT/$2" name=$3 dur
  mkdir -p "$dir"
  skip "$dir/$name.mp4" && return
  ffmpeg -v error -y -i "$src" -map 0:v:0 -map '0:a:0?' -vf "$SCALE720,fps=30" \
    -c:v libx264 -preset slow -crf 26 -maxrate 1.6M -bufsize 3.2M -pix_fmt yuv420p \
    -c:a aac -b:a 128k -movflags +faststart "$dir/$name.mp4"
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src")
  frame "$src" "$(awk "BEGIN{print $dur*0.4}")" "$dir/$name.webp"
  say "$dir/$name.mp4"
}

# preview <source> <slug> <start-seconds> [cover-seconds]
#   ->  preview.mp4 (<=8 s, silent) + cover.webp (frame at cover-seconds, default start+2)
preview() {
  local src="$SRC/$1" dir="$OUT/$2" start=$3 cover_at=${4:-}
  [[ -z $cover_at ]] && cover_at=$(awk "BEGIN{print $start+2}")
  mkdir -p "$dir"
  skip "$dir/preview.mp4" && return
  ffmpeg -v error -y -ss "$start" -t 8 -i "$src" -an -vf "$SCALE720,fps=30" \
    -c:v libx264 -preset slow -crf 30 -maxrate 1.2M -bufsize 2.4M -pix_fmt yuv420p \
    -movflags +faststart "$dir/preview.mp4"
  frame "$src" "$cover_at" "$dir/cover.webp"
  say "$dir/preview.mp4"
}

echo "loore"
img "Loore/Shirt.jpg"            loore shirt
img "Loore/Logo.jpg"             loore logo
img "Loore/Logo black.jpg"       loore logo-black
img "Loore/Full Name White.jpg"  loore wordmark-white
img "Loore/Full name Black.jpg"  loore wordmark-black
vid "Loore/Loore.mp4"            loore reveal
preview "Loore/Loore.mp4"        loore 0

echo "victorious-in-praise"
img "Victorious in Praise/VIP 1.jpg"            victorious-in-praise vip-1
img "Victorious in Praise/Call for sponsors.jpg" victorious-in-praise call-for-sponsors
for i in 1 2 3 4 5 6 7 8; do
  img "Victorious in Praise/Confirmed $i.jpg"   victorious-in-praise "confirmed-$i"
done

echo "mid-year-praise-2026"  # curated: one of each design, not every minister variant
M="Motion Graphics"
vid "$M/Follow Us MYP.mp4"                                   mid-year-praise-2026 follow-us
vid "$M/MYP Breaker.mp4"                                     mid-year-praise-2026 breaker
vid "$M/Now Ministering (Tee Caleb).mp4"                     mid-year-praise-2026 now-ministering
vid "$M/Now Ministering (Pastor Dele Graceman).mp4"          mid-year-praise-2026 now-ministering-2
vid "$M/Now Ministering LT (Tee Caleb).mp4"                  mid-year-praise-2026 lower-third
vid "$M/Now Ministering Screen (Enny Tolulope Adejugbe).mp4" mid-year-praise-2026 screen
preview "$M/Now Ministering (Tee Caleb).mp4"                 mid-year-praise-2026 2

echo "lfc-futa"
vid "LFC FUTA/Follow Us FUTA screen.mp4"   lfc-futa screen-1
vid "LFC FUTA/Follow Us FUTA screen_1.mp4" lfc-futa screen-2
vid "LFC FUTA/Follow Us.mp4"               lfc-futa follow-us
preview "LFC FUTA/Follow Us FUTA screen.mp4" lfc-futa 0 0.5  # cover: glass shatter, not the socials card

echo "transformation-5"
vid "Transformation 5.0/T 5.0 v2.mp4"     transformation-5 teaser
preview "Transformation 5.0/T 5.0 v2.mp4" transformation-5 0 7  # cover: clean logo after the glitch

echo "chsg-motion"
vid "CHSG/School Clerk.mp4"         chsg-motion school-clerk
vid "CHSG/School Clerk Search.mp4"  chsg-motion school-clerk-search
vid "CHSG/CHSG Luxury Plus.mp4"     chsg-motion luxury-plus
vid "CHSG/LuxryPlus  Search.mp4"    chsg-motion luxury-plus-search
vid "CHSG/CHSG Power.mp4"           chsg-motion power
vid "CHSG/CHSG Power Search.mp4"    chsg-motion power-search
preview "CHSG/School Clerk.mp4"     chsg-motion 5

echo "chsg-videography"
vid "CHSG SCC/Copy of CHSG Vid 2.mp4"     chsg-videography vid-2
vid "CHSG SCC/Copy of Vid 3 Exported.mp4" chsg-videography vid-3
vid "CHSG SCC/Luxery Plus.mp4"            chsg-videography luxury-plus
vid "CHSG SCC/Itel Solar 4K.mp4"          chsg-videography itel-solar
preview "CHSG SCC/Itel Solar 4K.mp4"      chsg-videography 5

echo "ny-videography"
vid "NY Vids/Vid 1 Export.mp4"     ny-videography vid-1
vid "NY Vids/Video 2 Export.mp4"   ny-videography vid-2
preview "NY Vids/Vid 1 Export.mp4" ny-videography 3

# No LFC FUTA or "Follow Us" cuts: those are social end cards with other orgs' handles.
echo "site (showreel: 6 x 3 s landscape cuts)"
mkdir -p "$OUT/site"
if ! skip "$OUT/site/showreel.mp4"; then
  cuts=(
    "$M/MYP Breaker.mp4|3"
    "$M/Now Ministering Screen (Enny Tolulope Adejugbe).mp4|4"
    "Loore/Loore.mp4|3"
    "CHSG/School Clerk.mp4|8"
    "$M/Now Ministering (Tee Caleb).mp4|4"
    "Transformation 5.0/T 5.0 v2.mp4|5"
  )
  args=() filters="" labels=""
  for i in "${!cuts[@]}"; do
    IFS='|' read -r f ss <<<"${cuts[$i]}"
    args+=(-ss "$ss" -t 3 -i "$SRC/$f")
    filters+="[$i:v]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,setsar=1,fps=30[v$i];"
    labels+="[v$i]"
  done
  ffmpeg -v error -y "${args[@]}" -filter_complex "${filters}${labels}concat=n=${#cuts[@]}:v=1:a=0[out]" \
    -map '[out]' -c:v libx264 -preset slow -crf 30 -maxrate 1.1M -bufsize 2.2M -pix_fmt yuv420p \
    -movflags +faststart "$OUT/site/showreel.mp4"
  ffmpeg -v error -y -i "$OUT/site/showreel.mp4" -vf scale=-2:480 -c:v libx264 -preset slow -crf 30 \
    -maxrate 600k -bufsize 1.2M -pix_fmt yuv420p -movflags +faststart "$OUT/site/showreel-480.mp4"
  frame "$OUT/site/showreel.mp4" 1 "$OUT/site/showreel.webp"
  say "$OUT/site/showreel.mp4"; say "$OUT/site/showreel-480.mp4"
fi


# Photography (from the Pixieset galleries; sources in assets/portfolio/photography/)
echo "mrs-aderonke"
img "photography/mrsaderonke/04.jpg" mrs-aderonke 01
img "photography/mrsaderonke/05.jpg" mrs-aderonke 02
img "photography/mrsaderonke/01.jpg" mrs-aderonke 03
img "photography/mrsaderonke/10.jpg" mrs-aderonke 04
img "photography/mrsaderonke/06.jpg" mrs-aderonke 05
img "photography/mrsaderonke/11.jpg" mrs-aderonke 06
img "photography/mrsaderonke/13.jpg" mrs-aderonke 07
img "photography/mrsaderonke/09.jpg" mrs-aderonke 08
img "photography/mrsaderonke/16.jpg" mrs-aderonke 09
echo "studio-portraits"
img "photography/saishoot/04.jpg" studio-portraits 01
img "photography/saishoot/02.jpg" studio-portraits 02
img "photography/saishoot/01.jpg" studio-portraits 03
img "photography/saishoot/06.jpg" studio-portraits 04
img "photography/saishoot/05.jpg" studio-portraits 05
img "photography/saishoot/08.jpg" studio-portraits 06
img "photography/saishoot/03.jpg" studio-portraits 07
img "photography/ayinlashoot/03.jpg" studio-portraits 08
img "photography/ayinlashoot/01.jpg" studio-portraits 09
echo "outdoor-portraits"
img "photography/feranmisshoot/02.jpg" outdoor-portraits 01
img "photography/phynashoot/06.jpg" outdoor-portraits 02
img "photography/ninoshoot/01.jpg" outdoor-portraits 03
img "photography/dripxhange/01.jpg" outdoor-portraits 04
img "photography/feranmisshoot/04.jpg" outdoor-portraits 05
img "photography/phynashoot/12.jpg" outdoor-portraits 06
img "photography/ninoshoot/05.jpg" outdoor-portraits 07
img "photography/dripxhange/04.jpg" outdoor-portraits 08
img "photography/feranmisshoot/03.jpg" outdoor-portraits 09
img "photography/phynashoot/03.jpg" outdoor-portraits 10
img "photography/ninoshoot/10.jpg" outdoor-portraits 11
img "photography/feranmisshoot/07.jpg" outdoor-portraits 12
echo "state-youth-assembly"
img "photography/stateyouthassembly/04.jpg" state-youth-assembly 01
img "photography/stateyouthassembly/08.jpg" state-youth-assembly 02
img "photography/stateyouthassembly/05.jpg" state-youth-assembly 03
img "photography/stateyouthassembly/12.jpg" state-youth-assembly 04
img "photography/stateyouthassembly/16.jpg" state-youth-assembly 05
img "photography/stateyouthassembly/10.jpg" state-youth-assembly 06
img "photography/stateyouthassembly/15.jpg" state-youth-assembly 07
img "photography/stateyouthassembly/06.jpg" state-youth-assembly 08
echo "chemistry-it-defense"
img "photography/chemistrydefense/07.jpg" chemistry-it-defense 01
img "photography/chemistrydefense/05.jpg" chemistry-it-defense 02
img "photography/chemistrydefense/08.jpg" chemistry-it-defense 03
img "photography/chemistrydefense/03.jpg" chemistry-it-defense 04
img "photography/chemistrydefense/13.jpg" chemistry-it-defense 05
img "photography/chemistrydefense/14.jpg" chemistry-it-defense 06
img "photography/chemistrydefense/16.jpg" chemistry-it-defense 07

# About page portrait (sent by the client, Dec 2026)
echo "site"
img "site/founder.jpg" site founder

echo "done: $(du -sh "$OUT" | cut -f1) in $OUT"
