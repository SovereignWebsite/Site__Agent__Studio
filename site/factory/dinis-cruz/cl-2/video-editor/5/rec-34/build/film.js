(()=>{const c=(n)=>`cap/${n}-${O}.png`;
const S=()=>[ // [capture, start, end, highlight?]
 ['top',v('V03')-.2,at('V03','choose')-.1,0],['event',at('V03','choose')-.1,at('V03','large')-.3,1],['title',at('V03','large')-.3,at('V03','your')-.2,1],
 ['msg0',at('V03','your')-.2,at('V03','your')+.4,0],['msg1',at('V03','your')+.4,at('V03','your')+.8,0],['msg2',at('V03','your')+.8,at('V03','your')+1.2,0],['msg3',at('V03','your')+1.2,at('V03','your')+1.6,0],['msg4',at('V03','your')+1.6,v('V04')-.1,1],
 ['draw-Saturn',v('V04')-.1,v('V04')+.7,0],['draw-Blossom',v('V04')+.7,v('V04')+1.5,0],['draw-Balloon',v('V04')+1.5,at('V04','save')-.2,0],['save',at('V04','save')-.2,v('V05')-.2,1],
 ['open0',at('V06','give')-.3,at('V06','read')-.2,1],['opened',at('V06','read')-.2,v('V07')-.1,1],['anyone',v('V07')-.1,v('V08')-.2,1]];
window.FILM={id:'rec-34',title:'A card for a friend',kind:'in',actor:'person',picture:'cap/card.png',drawing:[230,270,970,930],url:'send.sgit.ai/tools/cards/',
 forWhom:'For anybody who wants to send a greeting with a message inside.',shows:['Make a card, and save it','What the coloured squares hold','Who can read it: whoever has it'],
 chapters:[['V01','Who can read it'],['V03','Make the card'],['V05','What is in the picture'],['V06','Your friend opens it'],['V08','Which kind?']],
 credits:[['People',['Dinis Cruz: the idea']],['Agents',['cl-2.services.video-editor-5: script, recording, build','cl-2.services.video-editor-6: the series, with editor-5','cl-2.services.video: check, voice and music','cl-2.send.conductor: check of the claims']],['Platforms',['send.sgit.ai: the pages shown, v0.2.20 beta','ElevenLabs: voice and music']]],
 introAt:()=>[0,v('V01')-.1],lastAt:()=>[v('V08')-.2,TL.credits_s+.3],
 assets:()=>[...new Set(S().map(q=>c(q[0])))],
 scenes(t){let s='';const g=G(),h=g.h-(O==='L'?0:40),w=h*.8,x=g.x+(g.w-w)/2,y=g.y+(g.h-h)/2;
  const o1=fade(t,v('V01')-.3,v('V03')-.1);if(o1>0){img('cap/card.png',x,y,w,h,o1);const p=fade(t,at('V02','whoever')-.1,v('V03')-.1);s+=`<path d="M${x+w*.063} ${y+h*.158}h${w*.425*P(t,at('V02','whoever')-.1,.9)}" stroke="${C.mag}" stroke-width="7" stroke-linecap="round" opacity="${p}"/>`}
  s+=explainer(t,v('V05')-.2,v('V06')-.1,at('V05','key'));
  const a=v('V06')-.1,b=at('V06','give')-.3,o2=fade(t,a,b);if(o2>0){const m=P(t,a+.3,1),pw=O==='L'?300:380,x0=g.x+g.w*.2,x1=g.x+g.w*.8,yy=g.y+g.h*.5;s+=`<g opacity="${o2}">`+who(x0,yy+pw*.95,1.3,C.ink2)+who(x1,yy+pw*.95,1.3,C.org)+T(x0,yy+pw*.95+100,'you',{size:34,anchor:'middle'})+T(x1,yy+pw*.95+100,'your friend',{size:34,anchor:'middle'})+'</g>';img('cap/card.png',x0+(x1-x0)*m-pw/2,yy-pw*.75,pw,pw*1.25,o2)}
  const A=S();for(let i=0;i<A.length;i++){const [n,p,q,k]=A[i];s+=page(t,p-.12,q+.12,c(n),{f:.24,cut:!!A[i+1]&&A[i+1][1]===q,hl:k?RECTS[`${n}-${O}`]:null})}return s}}})();
