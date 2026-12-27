#!/bin/bash
# run.sh <r34|r35> <audio dir with vo.json> <version> [render|ocr|all]: voice -> timeline -> mix -> two layouts -> padded three-pass OCR
set -eo pipefail
K=/home/user/work/series; R=$K/$1; AU=$2; V=$3; M=${4:-all}; N=rec-${1#r}; S=/home/user/Site__Agent__Studio/site/factory/dinis-cruz/cl-2/video/source/send-pictures-series/music.mp3
cd $R; mkdir -p out ocr
if [ $M != ocr ]; then
 python3 $K/words_vo.py script.md $AU words.json; HOLDS=holds.json python3 $K/build_timeline.py script.md timeline.json words.json; python3 $K/mix.py timeline.json words.json $AU $S out/mix.wav
 E=$(python3 -c "import json;print(json.load(open('timeline.json'))['total'])")
 for O in P L; do P=()
  for i in 0 1 2 3; do read a b < <(python3 -c "n=round($E*30);print(n*$i//4/30, n*($i+1)//4/30)"); node render.js timeline.json $O video out/$O$i.mp4 opts$O.json $a $b & P+=($!); done; for p in ${P[@]}; do wait $p; done
  printf "file '$O%s.mp4'\n" 0 1 2 3 > out/c$O.txt
  ffmpeg -y -loglevel error -f concat -safe 0 -i out/c$O.txt -i out/mix.wav -map 0:v -map 1:a -vf hqdn3d=1.5:1.5:8:8 -c:v libx264 -preset medium -crf 17 -g 60 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest out/$N-$V-$O.mp4
 done; sha256sum out/$N-$V-?.mp4; echo rendered $(date -u +%H:%M:%S)
fi
[ $M = render ] && exit 0
T=$(python3 -c "import json;t=json.load(open('timeline.json'));print(t['lines']['V03']['s']+3)")
for O in L P; do node control.js timeline.json $O 2 ocr/dark-$O.png dark; node control.js timeline.json $O $T ocr/light-$O.png light; rm -rf ocr/$O; done
export OMP_THREAD_LIMIT=1 OCR_PROCS=2; P=()
for O in L P; do python3 $K/ocr.py out/$N-$V-$O.mp4 ocr/$O ocr/dark-$O.png ocr/light-$O.png > ocr/summary$O.txt 2>&1 & P+=($!); done; for p in ${P[@]}; do wait $p; done
cat ocr/summary?.txt; echo ocr $(date -u +%H:%M:%S)
