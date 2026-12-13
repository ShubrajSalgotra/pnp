#!/bin/sh
# Put clips in scripts/media/originals, then run from the project root:  sh scripts/media/convert-videos.sh
# Writes a small WebM, an MP4 fallback for older iPhones and a WebP poster to public/video.
# The names used on the home page are listed in src/components/landing/landingContent.ts (STEPS).
set -e
for src in scripts/media/originals/*.mp4; do
  [ -f "$src" ] || { echo "No clips in scripts/media/originals"; exit 1; }
  name=$(basename "${src%.*}")
  scale="scale='min(480,iw)':-2,fps=30"
  ffmpeg -y -v error -i "$src" -vf "$scale" -c:v libvpx-vp9 -crf 46 -b:v 0 -row-mt 1 -cpu-used 3 -c:a libopus -b:a 48k "public/video/$name.webm"
  ffmpeg -y -v error -i "$src" -vf "$scale" -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -c:a aac -b:a 64k -movflags +faststart "public/video/$name.mp4"
  ffmpeg -y -v error -ss 1 -i "$src" -frames:v 1 -vf "scale=480:-2" -c:v libwebp -quality 72 "public/video/$name.webp"
  echo "$name done"
done
