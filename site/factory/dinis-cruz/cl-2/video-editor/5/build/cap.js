// Shared capture: real pages only. shot() refuses while backup words are visible.
const {chromium}=require('playwright');const fs=require('fs');
exports.run=async(dir,fn)=>{fs.mkdirSync(dir+'/cap',{recursive:true});const b=await chromium.launch(),rects={};
 const ctx=()=>b.newContext({viewport:{width:1000,height:750},deviceScaleFactor:2.5,acceptDownloads:true,locale:'en-GB'});
 const open=async(c,u)=>{const p=await c.newPage();p.setDefaultTimeout(12000);await p.goto('https://send.sgit.ai/'+u,{waitUntil:'networkidle'});return p};
 const shot=async(p,name,centre,hl)=>{for(const [o,w,h] of [['L',1000,750],['P',432,480]]){await p.setViewportSize({width:w,height:h});
   if(await p.locator('#backup-words').count()&&await p.isVisible('#backup-words'))throw new Error('backup words visible: no shot');
   await p.locator(centre).first().evaluate(e=>{const r=e.getBoundingClientRect();window.scrollBy({top:r.height>innerHeight-110?r.top-90:r.top+r.height/2-innerHeight/2-30,behavior:'instant'})});await p.waitForTimeout(250);
   await p.screenshot({path:`${dir}/cap/${name}-${o}.png`});const q=hl&&await p.locator(hl).first().boundingBox();if(q)rects[`${name}-${o}`]=[q.x/w,q.y/h,q.width/w,q.height/h].map(z=>+z.toFixed(4))}
   await p.setViewportSize({width:1000,height:750})};
 const save=async(p,sel,file)=>{const [d]=await Promise.all([p.waitForEvent('download'),p.click(sel)]);await d.saveAs(`${dir}/cap/${file}`)};
 try{await fn({ctx,open,shot,save,dir});fs.writeFileSync(dir+'/cap/rects.json',JSON.stringify(rects,null,1));console.log(dir,'ok',Object.keys(rects).length,'rects')}catch(e){console.log(dir,'FAIL',e.message.split('\n').slice(0,3).join(' '))}finally{await b.close()}};
