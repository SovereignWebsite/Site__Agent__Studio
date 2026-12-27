# positive controls: faint colours of this look (caption-to-come grey on dark, muted grey on the site's white pages)
cd /home/user/work/r36; D='#A08FA6'; M='#5B6675'
node control.js timeline.json L 34 ocr/control-dark-L.png "[[90,700,\"$D\"],[600,800,\"$D\"],[1320,700,\"$D\"],[60,1035,\"$D\"],[1320,1020,\"$D\"]]"
node control.js timeline.json P 34 ocr/control-dark-P.png "[[60,900,\"$D\"],[400,1100,\"$D\"],[60,1300,\"$D\"],[60,1680,\"$D\"],[40,1890,\"$D\"]]"
node control.js timeline.json L 18.4 ocr/control-light-L.png "[[100,650,\"$M\"]]"
node control.js timeline.json P 18.4 ocr/control-light-P.png "[[90,900,\"$M\"],[90,1000,\"$M\"]]"
cd ../r37
node control.js timeline.json L 26 ocr/control-light-L.png "[[760,300,\"$M\"],[760,500,\"$M\"],[1320,700,\"$D\"]]"
node control.js timeline.json P 26 ocr/control-light-P.png "[[655,750,\"$M\"],[60,1700,\"$D\"]]"
