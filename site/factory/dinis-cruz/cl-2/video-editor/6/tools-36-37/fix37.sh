set -e; cd /home/user/work/r37
E=$(python3 -c "import json;print(json.load(open('timeline.json'))['total'])")
q(){ python3 -c "print(round($E*$1/4*30)/30)"; }
V="-map 0:v -map 1:a -vf hqdn3d=1.5:1.5:8:8 -c:v libx264 -preset medium -crf 17 -g 60 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest"
for i in 0 1 2 3; do node render.js timeline.json L video out/L$i.mp4 opts.json $(q $i) $(q $((i+1))) & done; wait; echo "L parts $(date -u +%T)"
node render.js timeline.json P video out/P0.mp4 opts.json 0 $(q 1) &
printf "file 'L0.mp4'\nfile 'L1.mp4'\nfile 'L2.mp4'\nfile 'L3.mp4'\n" > out/cL.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i out/cL.txt -i audio/mix.wav $V out/tL.mp4; mv out/tL.mp4 out/rec-37-v0.1-L.mp4; wait
ffmpeg -y -loglevel error -f concat -safe 0 -i out/cP.txt -i audio/mix.wav $V out/tP.mp4; mv out/tP.mp4 out/rec-37-v0.1-P.mp4
sha256sum out/rec-37-v0.1-*.mp4; echo "done $(date -u +%T)"
