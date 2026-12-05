// Render how-it-works.html to frames, one call per orientation.
// Usage: node render.cjs l outdir   (landscape 1280x720)
//        node render.cjs p outdir   (portrait 1080x1920)
// Then: ffmpeg -framerate 15 -i outdir/f%05d.jpg -i song.mp3 ... (see the recipe page).
const {chromium}=require('playwright');(async()=>{const port=process.argv[2]==='p';const out=process.argv[3];
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:port?{width:1080,height:1920}:{width:1280,height:720}});
await p.goto('file://'+process.cwd()+'/how-it-works.html?render&layout=d&font=dmserif'+(port?'&portrait':''));
await p.waitForTimeout(1500);await p.evaluate(()=>document.fonts.ready);
const FPS=15,TOT=await p.evaluate(()=>window.TOTAL),N=Math.floor(TOT*FPS);
for(let i=0;i<N;i++){await p.evaluate(t=>window.setTime(t),i/FPS);await p.screenshot({path:`${out}/f${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92})}
console.log(out,'frames',N);await b.close()})()
