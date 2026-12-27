(()=>{const c=(n)=>`cap/${n}-${O}.png`;
const S=()=>[['make',v('V02')-.2,at('V02','public')-.2,1],['pub',at('V02','public')-.2,v('V03')-.1,1],
 ['addkey',at('V04','you')+.1,at('V04','then')-.1,1],['compare',at('V04','then')-.1,at('V04','now')-.2,1],['form',at('V04','now')-.2,at('V04','now')+.1,0],['type1',at('V04','now')+.1,at('V04','now')+.5,0],['type2',at('V04','now')+.5,at('V04','now')+.9,0],['type3',at('V04','now')+.9,v('V05')-.1,1],
 ['save',v('V05')-.1,at('V05','the',2)-.1,1],
 ['open0',v('V06')-.1,at('V06','open')+.6,1],['opened',at('V06','open')+.6,v('V07')-.1,1],['refused',v('V07')-.1,v('V08')-.2,1]];
window.FILM={id:'rec-35',title:'A password for one person',kind:'out',actor:'person',picture:'cap/secret.png',drawing:[60,360,1140,1130],skip:[390,500,870,960],url:'send.sgit.ai/use-cases/for-one-person/',
 forWhom:'For anybody who has to send a password to one person.',shows:['A pair of keys','Check that the key is theirs','What everybody else sees'],
 chapters:[['V01','Same picture, two people'],['V02','They give you their key'],['V04','You encrypt the password'],['V05','What is in the picture'],['V06','Who can open it'],['V08','Which kind?']],
 credits:[['People',['Dinis Cruz: the idea']],['Agents',['cl-2.services.video-editor-5: script, recording, build','cl-2.services.video-editor-6: the series, with editor-5','cl-2.services.video: check, voice and music','cl-2.send.conductor: check of the claims']],['Platforms',['send.sgit.ai: the pages shown, v0.2.20 beta','ElevenLabs: voice and music']]],
 introAt:()=>[0,v('V01')-.1],lastAt:()=>[v('V08')-.2,TL.credits_s+.3],
 assets:()=>[...S().map(q=>c(q[0])),'cap/pub.png',...['L','P'].map(o=>`cap/opened-${o}.png`),...['L','P'].map(o=>`cap/refused-${o}.png`)],
 scenes(t){let s='';const g=G(),isL=O==='L';
  // V01: the same picture in two browsers; parts of the real phone captures
  const o1=fade(t,v('V01')-.3,v('V02')-.1);if(o1>0){[['opened','With the key',C.teal,at('V01','one')],['refused','Without the key',C.org,at('V01','the',2)]].forEach(([n,l,col,tt],i)=>{const im=IMG[`cap/${n}-P.png`].im,w=isL?590:900,h=isL?w*im.height/im.width:500,x=isL?g.x+i*640:90,y=isL?g.y+130:g.y+64+i*590,op=o1*(.35+.65*P(t,tt-.2,.4));
    const k=X();k.save();k.globalAlpha=op;k.beginPath();k.roundRect(x,y,w,h,18);k.clip();k.drawImage(im,0,im.height*(isL?0:i?.2:.3),im.width,im.width*h/w,x,y,w,h);k.restore();s+=T(x,y-22,l,{size:36,wt:700,fill:col,op})})}
  const o3=fade(t,v('V03')-.1,at('V04','you')+.1);if(o3>0){const h=g.h-(isL?0:40),w=h*.8,x=g.x+(g.w-w)/2,y=g.y+(g.h-h)/2;img('cap/pub.png',x,y,w,h,o3);const p=fade(t,at('V03','it')-.1,v('V04'));s+=`<rect x="${x+w*.05}" y="${y+h*.966}" width="${w*.74}" height="${h*.026}" rx="8" fill="none" stroke="${C.mag}" stroke-width="5" opacity="${p}"/>`}
  const A=S();for(let i=0;i<A.length;i++){const [n,p,q,k]=A[i];s+=page(t,p-.12,q+.12,c(n),{f:.24,cut:!!A[i+1]&&A[i+1][1]===q,vp:n==="compare"?-1:8,hl:k?RECTS[`${n}-${O}`]:null})}
  const o2=fade(t,at('V02','private')-.2,v('V03')-.1);if(o2>0){const y=g.y+g.h-110;s+=`<g opacity="${o2}"><rect x="${g.x}" y="${y}" width="${g.w}" height="110" fill="${C.dark}" opacity="0.95"/>`+T(g.x+g.w/2,y+66,'Save the backup, and keep its words apart from it.',{size:isL?38:36,wt:700,anchor:'middle'})+'</g>'}
  return s+explainer(t,at('V05','the',2)-.1,v('V06')-.1,at('V05','private'))}}})();
