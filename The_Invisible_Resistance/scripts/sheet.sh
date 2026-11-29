#!/usr/bin/env bash
# Contact sheet: scripts/sheet.sh <dir> <out.png> [cols]
dir=$1; out=$2; cols=${3:-4}
n=$(ls "$dir"/f*.png | wc -l); rows=$(( (n + cols - 1) / cols ))
ffmpeg -loglevel error -y -pattern_type glob -i "$dir/f*.png" \
  -vf "scale=360:640,drawtext=fontfile=/usr/share/fonts/opentype/inter/Inter-Medium.otf:text='%{eif\:n\:d}':x=8:y=8:fontsize=18:fontcolor=red,tile=${cols}x${rows}:padding=6:color=0x777777" \
  -frames:v 1 "$out"
