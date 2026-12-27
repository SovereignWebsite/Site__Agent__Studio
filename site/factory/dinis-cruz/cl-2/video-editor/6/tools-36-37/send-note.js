const {start}=require('/home/user/work/cap.js');
(async()=>{const s=await start('cap36',{h:1700});const p=s.p;let step='open';try{
 await p.goto('https://send.sgit.ai/tools/cards/');await p.waitForSelector('#save');await s.shot('page');
 step='choose';await p.getByText('My own words',{exact:true}).click();await p.getByText('Liftoff',{exact:true}).click();await p.waitForTimeout(800);await s.shot('own-words');
 step='words';const T='A note for any agent',M='The build is green. The new docs are on the test site. No reply needed.';
 await p.fill('#title','');for(let i=5;i<T.length+7;i+=7){await p.fill('#title',T.slice(0,i));await p.waitForTimeout(120);await s.shot('title')}
 step='note';for(let i=0;i<=M.length+8;i+=9){await p.fill('#text',M.slice(0,i));await p.waitForTimeout(120);await s.shot('text')}
 await p.waitForTimeout(1200);await s.shot('ready');
 step='save';await s.shot('save','#save');await s.save('#save','../passed/note.png');await p.waitForTimeout(500);await s.shot('saved');
 console.log('saved')}catch(e){console.log('failed at',step)}finally{await s.end()}})()
