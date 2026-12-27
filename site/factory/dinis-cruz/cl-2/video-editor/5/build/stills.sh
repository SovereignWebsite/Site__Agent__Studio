cd /home/user/work/series
for r in r34 r35; do T=$(cd $r; python3 -c "
import json;t=json.load(open('timeline.json'));l=t['lines'];print([2.0]+[round(l[k]['s']+(l[k]['e']-l[k]['s'])*f,1) for k in l for f in (.3,.9)]+[round(t['total']-.5,1)])"); rm -rf $r/st; mkdir -p $r/st; for o in L P; do (cd $r; timeout 60 node render.js timeline.json $o stills st/s opts.json "$T" 2>&1 | grep -E "Error|missing" | head -3) & done; done; wait
for r in r34 r35; do montage $(ls -v $r/st/s_L_*.png) -resize 620x -tile 4x -geometry +5+5 $r-sL.jpg & montage $(ls -v $r/st/s_P_*.png) -resize 330x -tile 9x -geometry +5+5 $r-sP.jpg & done; wait
