#!/bin/bash
set -e
cd /home/user/work/r30/kit
E=$(python3 -c "import json;print(json.load(open('timeline.json'))['total'])")
r(){ O=$1; Q=$(python3 -c "print($E/4)")
 for i in 0 1 2 3; do a=$(python3 -c "print(round($Q*$i,3))"); b=$(python3 -c "print(round($Q*($i+1),3) if $i<3 else $E)")
  node render.js timeline.json $O video out/$O$((i+1)).mp4 opts$O.json $a $b & done; wait
 (cd out; printf "file '${O}1.mp4'\nfile '${O}2.mp4'\nfile '${O}3.mp4'\nfile '${O}4.mp4'\n" > c$O.txt
 ffmpeg -y -loglevel error -f concat -safe 0 -i c$O.txt -i ../audio/mix.wav -map 0:v -map 1:a -vf hqdn3d=1.5:1.5:8:8 -c:v libx264 -preset medium -crf 17 -g 60 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest rec-30-v0.1-$O.mp4)
}
r P; r L
sha256sum out/rec-30-v0.1-*.mp4
echo rendered $(date -u +%H:%M:%S)
EOT=118
node control.js timeline.json L $EOT ocr/control-L.png; node control.js timeline.json P $EOT ocr/control-P.png
export OMP_THREAD_LIMIT=1
python3 ocr.py out/rec-30-v0.1-P.mp4 ocr/P ocr/control-P.png > ocr/summaryP.txt 2>&1 &
python3 ocr.py out/rec-30-v0.1-L.mp4 ocr/L ocr/control-L.png > ocr/summaryL.txt 2>&1 &
wait; echo ocr $(date -u +%H:%M:%S)
