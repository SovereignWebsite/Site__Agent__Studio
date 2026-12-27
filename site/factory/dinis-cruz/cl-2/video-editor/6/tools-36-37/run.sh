#!/bin/bash
# run.sh <36|37>: renders both layouts in four parts each, joins them with the mix
set -e; r=$1; V=${2:-v0.1}; cd /home/user/work/r$r
E=$(python3 -c "import json;print(json.load(open('timeline.json'))['total'])")
for O in P L; do for i in 0 1 2 3; do a=$(python3 -c "print(round($E*$i/4*30)/30)"); b=$(python3 -c "print(round($E*($i+1)/4*30)/30)"); node render.js timeline.json $O video out/$O$i.mp4 opts.json $a $b & done; wait
 for i in 0 1 2 3; do echo "file '$O$i.mp4'"; done > out/c$O.txt
 ffmpeg -y -loglevel error -f concat -safe 0 -i out/c$O.txt -i audio/mix.wav -map 0:v -map 1:a -vf hqdn3d=1.5:1.5:8:8 -c:v libx264 -preset medium -crf 17 -g 60 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest out/rec-$r-$V-$O.mp4; done
sha256sum out/rec-$r-$V-*.mp4; echo "rendered $r $(date -u +%H:%M:%S)"
