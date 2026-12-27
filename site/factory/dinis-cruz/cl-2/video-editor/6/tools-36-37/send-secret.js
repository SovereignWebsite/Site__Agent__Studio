// The sender: compares the short text with what the receiver told it, then encrypts the made-up secret.
const {start}=require('/home/user/work/cap.js');const fs=require('fs');
(async()=>{const told=fs.readFileSync('../passed/compare.txt','utf8').trim();const s=await start('cap37',{h:1700});const p=s.p;let step='open';try{
 await p.goto('https://send.sgit.ai/use-cases/for-one-person/');await p.waitForSelector('#secret-text');await p.waitForTimeout(800);await s.shot('page');
 step='key';await p.setInputFiles('#their-picture','../passed/public-key.png');await p.waitForSelector('#their-key-says .compare');await p.waitForTimeout(400);
 const same=(await p.textContent('#their-key-says .compare')).trim()===told;console.log(same?'same key':'not the same');if(!same)throw 0;
 await s.shot('key','#their-key-says .compare');
 step='no end date';await p.selectOption('#secret-days','0');await p.waitForTimeout(200);step='secret';const M='Test token for the film: paper-lantern-42 (made up)';for(let i=0;i<M.length+9;i+=9){await p.fill('#secret-text',M.slice(0,i));await p.waitForTimeout(120);await s.shot('text','#secret-text')}
 step='encrypt';await s.shot('go','#go');await p.click('#go');await p.waitForSelector('#result #locked-text',{state:'attached'});await p.waitForTimeout(900);await s.shot('result','#save-picture');
 step='save';await s.save('#save-picture','../passed/secret.png');await p.waitForTimeout(400);await s.shot('saved','#save-picture');console.log('saved')}
 catch(e){console.log('failed at',step)}finally{await s.end()}})()
