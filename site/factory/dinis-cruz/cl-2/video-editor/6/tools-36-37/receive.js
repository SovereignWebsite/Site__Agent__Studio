const {chromium}=require('playwright');
(async()=>{let step='start',c,text,ok=false;try{
 c=await chromium.launchPersistentContext('/home/user/work/v2/receiver/profile',{locale:'en-GB'});const p=c.pages()[0]||await c.newPage();
 step='open the page';await p.goto('https://send.sgit.ai/open/',{waitUntil:'networkidle'});
 step='give the picture';await p.setInputFiles('#open-picture','/home/user/work/v2/passed/secret.png');
 step='wait for the secret';await p.locator('#secret-text').waitFor({timeout:30000});
 step='read the secret';text=await p.locator('#secret-text').textContent();
 step='use the secret';const r=await fetch('http://127.0.0.1:8737/',{headers:{Authorization:'Bearer '+text}});text=null;if(r.status!==200)throw 0;
 step='close the secret';await p.click('#close-secret');
 step='close the browser';await c.close();c=null;ok=true;
}catch{text=null}finally{await c?.close().catch(()=>{})}
console.log(ok?'opened':'failed: '+step);process.exitCode=ok?0:1})();
