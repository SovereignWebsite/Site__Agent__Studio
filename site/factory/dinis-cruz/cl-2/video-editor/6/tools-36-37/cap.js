// Capture helper: drives the live page and saves real states as 2x PNGs, with where the pointer goes. Text only, no secrets printed.
const {chromium}=require('playwright');const fs=require('fs');
exports.start=async(dir,{profile,w=1280,h=900,mobile=false}={})=>{fs.mkdirSync(dir,{recursive:true});
 const o={viewport:{width:w,height:h},deviceScaleFactor:2,acceptDownloads:true,isMobile:mobile,hasTouch:mobile,locale:'en-GB'};
 let b,c; if(profile) c=await chromium.launchPersistentContext(profile,o); else {b=await chromium.launch();c=await b.newContext(o)}
 const p=c.pages()[0]||await c.newPage();const log=[];let n=0;
 return {p,c,log,
  shot:async(name,sel)=>{let box=null;if(sel){const l=p.locator(sel).first();await l.scrollIntoViewIfNeeded();box=await l.boundingBox()}
   const f=`${String(n++).padStart(2,'0')}-${name}.png`;await p.screenshot({path:dir+'/'+f});log.push({f,sel,box,url:p.url(),at:new Date().toISOString()})},
  save:async(sel,to)=>{const [d]=await Promise.all([p.waitForEvent('download'),p.locator(sel).first().click()]);await d.saveAs(to)},
  end:async()=>{fs.writeFileSync(dir+'/log.json',JSON.stringify(log,null,1));await c.close();if(b)await b.close()}}};
