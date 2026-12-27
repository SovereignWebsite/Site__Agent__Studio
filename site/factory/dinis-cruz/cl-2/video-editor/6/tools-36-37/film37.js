const {start}=require('/home/user/work/cap.js');
(async()=>{let step='start',s;try{
 s=await start('/home/user/work/v2/receiver/cap37open',{profile:'/home/user/work/v2/receiver/profile',h:1420});const p=s.p;
 step='goto';await p.goto('https://send.sgit.ai/open/',{waitUntil:'networkidle'});
 step='picture';await p.setInputFiles('#open-picture','/home/user/work/v2/passed/secret.png');
 step='secret';await p.locator('#secret-text').waitFor({timeout:30000});await p.waitForTimeout(1200);
 step='top';await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(400);await s.shot('opened');
 step='sentence';const n=await p.evaluate(()=>{const e=[...document.querySelectorAll('main *')].filter(x=>/We cannot say who the sender is/i.test(x.textContent)&&x.getClientRects().length).pop();if(!e)return false;e.setAttribute('data-cap','1');return true});
 console.log('sentence found:',n);if(n)await s.shot('who-is-the-sender','[data-cap]');
 step='close';await p.click('#close-secret');console.log(JSON.stringify(s.log));
}catch{console.log('failed at',step)}finally{await s?.end()}})();
