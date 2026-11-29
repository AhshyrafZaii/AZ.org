#!/usr/bin/env bash
# Render the film. Usage: scripts/render.sh preview|master
set -euo pipefail
cd "$(dirname "$0")/.."
BROWSER=${REMOTION_BROWSER:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell}
mode=${1:-preview}
mkdir -p exports
if [ "$mode" = preview ] && [ -f exports/THE_INVISIBLE_RESISTANCE_MASTER.mp4 ]; then
  # Derive the review copy from the master so both always match.
  ffmpeg -loglevel error -y -i exports/THE_INVISIBLE_RESISTANCE_MASTER.mp4 \
    -vf scale=540:960:flags=lanczos -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p \
    -c:a aac -b:a 128k -t 90 -movflags +faststart exports/THE_INVISIBLE_RESISTANCE_PREVIEW.mp4
elif [ "$mode" = preview ]; then
  npx remotion render src/index.ts InvisibleResistance exports/_preview_raw.mp4 \
    --props='{"captions":true,"audio":true}' --scale=0.5 --crf=23 \
    --browser-executable="$BROWSER" --gl=swangle --concurrency=4 --log=warn
  ffmpeg -loglevel error -y -i exports/_preview_raw.mp4 -c:v copy \
    -af "loudnorm=I=-18:TP=-1.5:LRA=11" -c:a aac -b:a 160k -ar 48000 -movflags +faststart \
    exports/THE_INVISIBLE_RESISTANCE_PREVIEW.mp4
  rm exports/_preview_raw.mp4
else
  npx remotion render src/index.ts InvisibleResistance exports/_master_raw.mp4 \
    --props='{"captions":true,"audio":true}' --crf=16 \
    --browser-executable="$BROWSER" --gl=swangle --concurrency=4 --log=warn
  # Broadcast-range yuv420p (Remotion's JPEG frames arrive full-range), BT.709
  # tags, loudness-normalised AAC trimmed to exactly 90.000 s.
  ffmpeg -loglevel error -y -i exports/_master_raw.mp4 -t 90 \
    -vf "scale=in_range=full:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 14 -profile:v high \
    -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
    -af "loudnorm=I=-18:TP=-1.5:LRA=11" -c:a aac -b:a 256k -ar 48000 -movflags +faststart \
    exports/THE_INVISIBLE_RESISTANCE_MASTER.mp4
  rm exports/_master_raw.mp4
fi
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -of compact exports/THE_INVISIBLE_RESISTANCE_${mode^^}.mp4
