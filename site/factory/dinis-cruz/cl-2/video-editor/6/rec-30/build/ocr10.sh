#!/bin/bash
cd /home/user/work/r30/kit; export OMP_THREAD_LIMIT=1
node control.js timeline.json L 104 ocr/control-L.png & node control.js timeline.json P 104 ocr/control-P.png & wait
for O in L P; do python3 ocr.py out/rec-30-v1.0-$O.mp4 ocr/$O ocr/control-$O.png > ocr/summary$O.txt 2>&1 & done; wait
for O in L P; do LAY=$O python3 classify.py > ocr/classified$O.txt 2>&1 & done; wait
cat ocr/summary?.txt ocr/classified?.txt | cut -c1-300; date -u
