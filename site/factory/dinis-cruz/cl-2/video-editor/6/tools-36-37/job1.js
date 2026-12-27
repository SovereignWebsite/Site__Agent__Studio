const {start}=require('/home/user/work/cap.js');
(async()=>{let step='start',s;try{
 s=await start('/home/user/work/v2/receiver/cap36open',{h:1420});const p=s.p;
 step='goto';await p.goto('https://send.sgit.ai/open/',{waitUntil:'networkidle'});
 step='before';await s.shot('before');
 step='give picture';await p.setInputFiles('#open-picture','/home/user/work/v2/receiver/card.png');
 step='wait read-text';await p.locator('#read-text').waitFor({timeout:60000});await p.waitForTimeout(1200);
 step='top';await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(400);await s.shot('opened');
 step='sentence';const n=await p.evaluate(()=>{const e=[...document.querySelectorAll('body *')].filter(x=>x.textContent.trim().startsWith('Anyone else who has this picture can read it too')&&x.getClientRects().length).pop();if(!e)return null;e.setAttribute('data-cap','1');return {tag:e.tagName,cls:e.className,id:e.id,text:e.textContent}});
 console.log(JSON.stringify(n)); if(n) await s.shot('anyone-else','[data-cap]');
 console.log(JSON.stringify(s.log));
}catch(e){console.log('failed at',step)}finally{await s?.end()}})();
