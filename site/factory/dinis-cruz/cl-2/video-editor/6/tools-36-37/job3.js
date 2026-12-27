process.umask(0o077);const {start}=require('/home/user/work/cap.js');
(async()=>{let step='start',s;try{
 s=await start('/home/user/work/v2/receiver/cap37tall',{profile:'/home/user/work/v2/receiver/profile',h:1950});const p=s.p;
 step='goto';await p.goto('https://send.sgit.ai/use-cases/ask-for-a-secret/',{waitUntil:'networkidle'});
 step='key in profile';await p.locator('#my-key .compare').first().waitFor({timeout:30000});await p.waitForTimeout(1500);
 step='top';await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(400);
 step='shot';await s.shot('compare','#my-key .compare');
 step='row';const row=await p.getByText('In this browser since',{exact:true}).first().boundingBox();
 console.log('compare box:',JSON.stringify(s.log[0].box));console.log('since row box:',JSON.stringify(row));console.log('scrollY:',await p.evaluate(()=>scrollY));
}catch{console.log('failed at',step)}finally{await s?.end()}})();
