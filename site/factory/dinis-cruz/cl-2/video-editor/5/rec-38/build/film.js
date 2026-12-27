// rec-38: Dinis Cruz's own recording, two halves in step. Crops are in the recording's own pixels (left 826x794, right 446x794); files in f/ are 2x.
(()=>{const LOGO=`<g fill="currentColor"><path d="M3 3L38 14L29 30ZM6 61L27 40L22 51ZM25 49L30 39H46Z"/><path color="#FF9A45" d="M32 30L40 15L47 25ZM2 38L51 26Q57 24 63 30Q56 28 47 37Z"/></g><g color="#FF9A45" transform="translate(80 11)" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"><path d="M27 6C20 0 3 1 3 12C3 24 27 17 27 29C27 40 10 41 2 34"/><path transform="translate(34 0)" d="M32 8C22 -2 3 3 3 21C3 38 21 43 33 34V23H22"/><path transform="translate(75 0)" d="M4 15V38M4 2V7"/><path transform="translate(87 0)" d="M6 7V30Q6 40 17 38M1 15H16"/></g><g transform="translate(203 11)" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"><path d="M27 6C20 0 3 1 3 12C3 24 27 17 27 29C27 40 10 41 2 34"/><path transform="translate(34 0)" d="M4 26H26C26 10 3 10 3 26C3 38 16 42 25 35"/><path transform="translate(68 0)" d="M4 15V41M4 25C4 11 26 10 26 24V41"/><path transform="translate(102 0)" d="M27 1V41M27 26.5A12 12 0 1 1 3 26.5A12 12 0 1 1 27 26.5"/></g>`;
const logo=(cx,y,w,op=1)=>`<svg x="${cx-w/2}" y="${y}" width="${w}" height="${w*58/334}" viewBox="2 3 334 58" color="${C.ink}" opacity="${op}">${LOGO}</svg>`;
const lerp=(a,b,p)=>a.map((q,i)=>q+(b[i]-q)*p);
// clips: [side, from, to, seconds in the recording at from, at to, crop, crop at the end (push in), place, fade in]
// the seven drawings, by frame, while each one stands finished: Saturn, Monarch, Alpine, Liftoff, Blossom, Double helix, Balloon
const DR=[[1690,1707],[1892,1902],[1908,1917],[1926,1937],[1944,1957],[1963,1977],[1985,2005]];
const CARD=[460,237,320,393],CARD2=[460,119,320,393],isL=()=>O==='L';
const LP=()=>isL()?[40,140,605,743]:[300,200,480,589.5],RP=()=>isL()?[675,140,605,743]:[40,815,1000,585],BIG=()=>isL()?[40,80,730,896.6]:[190,200,700,859.7];
const R=(L,P)=>isL()?L:P;
let CL=null,KEY='';
function clips(){if(CL&&KEY===O)return CL;KEY=O;const x=(l,w,n)=>at(l,w,n),v1=v('V01'),drop=x('V01','drops'),op=x('V01','opens'),may=x('V01','may'),v2=v('V02')-.15,v3=v('V03')-.15,v4=v('V04')-.15,v5=v('V05')-.15,v6=v('V06')-.15,v7=v('V07')-.15;
 const msg=x('V02','write'),dr=x('V02','the',1),paste=x('V05','paste'),oth=x('V03','same');
 const open0=R([0,246,446,548],[0,440,446,261]),openA=R([0,46,446,548],[0,335,446,261]),close=R([6,335,286,351.3],[0,350,400,234]);
 return CL=[
 // V01 dropped and opened, then close on the message
 ['l',v1-.4,v2,9.7,12.6,CARD,null,LP()],
 ['r',v1-.4,op+.05,9.7,11.72,open0,null,RP()],
 ['r',op+.05,may-.25,11.95,12.4,openA,null,RP(),.12],['r',may-.25,v2,12.4,12.4,openA,close,RP(),0],
 // V02 the form, then the card
 ['l',v2,msg-.2,6.1,6.6,R([70,246,345,423.7],[70,322,345,201.8]),null,R([40,140,605,743],[40,200,1000,585])],
 ['l',msg-.2,v3,6.6,8.0,R([70,320,345,423.7],[70,560,345,201.8]),null,R([40,140,605,743],[40,200,1000,585]),.2],
 ['l',v2,v3,6.3,8.0,CARD,null,R([675,140,605,743],[300,810,480,589.5])],
 // V03 the balloon: made, dropped, opened
 ['l',v3,oth,14.1,15.0,CARD,null,LP()],['r',v3,oth,14.1,15.0,openA,null,RP()],
 ['l',oth,v4,20.7,22.5,CARD,null,LP()],['r',oth,v4,20.7,22.5,openA,null,RP()],
 // V04 the drawings
 ...DR.flatMap(([a,b],i)=>{const d=(v5-v4)/DR.length,s=v4+i*d,e=i<DR.length-1?s+d+.14:v5;return[['l',s,e,a/30,b/30,CARD2,null,BIG(),i?.14:0],['l',s,e,a/30,b/30,[78,636,300,154],null,R([800,400,480,246.4],[240,1090,600,308]),i?.14:0]]}),
 // V05 copy on the left, paste on the right. The right half is shown only after it was opened afresh; the open card is cropped to the drawing
 ['l',v5,paste-.45,69.0,70.2,[460,232,320,393],null,R([275,80,730,896.6],BIG())],['l',paste-.45,v6,70.3,70.3,[460,232,320,393],null,LP()],
 ['r',paste-.45,paste+.75,72.7,73.7,R([0,246,446,548],[0,525,446,261]),null,RP(),.25],['r',paste+.75,v6,74.1,74.8,R([102,47,244,299.7],[0,48,446,261]),null,RP(),.12],
 // V06 who can read it
 ['l',v6,v7,9.0,9.0,CARD,[481,258,277,340.2],R([280,80,730,896.6],[70,200,940,1154.5])]]}
const cur=t=>clips().filter(c=>t>=c[1]&&t<c[2]),file=(c,t)=>{const p=clamp((t-c[1])/(c[2]-c[1]));return`f/${c[0]}${Math.round((c[3]+(c[4]-c[3])*p)*30)}.jpg`};
function draw(c,t){const X2=X(),im=IMG[file(c,t)].im,p=P(t,c[1],1.1),cr=c[6]?lerp(c[5],c[6],p):c[5],[x,y,w,h]=c[7],op=c[8]?P(t,c[1],c[8]):1;
 X2.save();X2.imageSmoothingQuality='high';X2.globalAlpha=op;X2.beginPath();X2.roundRect(x,y,w,h,18);X2.clip();X2.drawImage(im,cr[0]*2,cr[1]*2,cr[2]*2,cr[3]*2,x,y,w,h);X2.restore()}
const box=(c,r,o)=>{const [x,y,w,h]=c[7],k=w/c[5][2];return`<rect x="${x+(r[0]-c[5][0])*k-6}" y="${y+(r[1]-c[5][1])*k-6}" width="${r[2]*k+12}" height="${r[3]*k+12}" rx="12" fill="none" stroke="${C.mag}" stroke-width="6" opacity="${o}"/>`};
const arrow=(p,o)=>{if(o<=0)return'';const L=isL(),d=L?`M560 105H${560+200*p}`:`M175 480V${480+200*p}`,hx=L?560+200*p:175,hy=L?105:480+200*p;return`<g opacity="${o}" stroke="${C.org}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${d}"/><path d="${L?`M${hx-20} ${hy-18}L${hx} ${hy}L${hx-20} ${hy+18}`:`M${hx-18} ${hy-20}L${hx} ${hy}L${hx+18} ${hy-20}`}"/></g>`};
const plate=(t,a,b,o)=>{const op=fade(t,a,b,.3);if(op<=0)return'';const L=isL(),cy=L?0:380;return`<g opacity="${op}"><rect width="${W}" height="${H}" fill="${C.bg}"/>`+o(L,cy)+'</g>'};
window.FILM={id:'rec-38',title:'Cards in action',kind:'in',actor:'person',picture:'card.png',drawing:[230,270,970,930],url:'send.sgit.ai/tools/cards/',
 chapters:[['V01','Drop it, and it opens'],['V02','Make one'],['V04','Pick a drawing'],['V05','Copy and paste'],['V06','Who can read it']],
 credits:[['People',['Dinis Cruz: the idea and the recording']],['Agents',['cl-2.services.video-editor-5: script, edit, build','cl-2.send.conductor: brief, check of the claims','cl-2.services.video: check, voice and music']],['Platforms',['send.sgit.ai: the pages shown, v0.2.32 beta','ElevenLabs: voice and music, made with AI']]],
 assets:()=>[],frames:t=>cur(t).map(c=>file(c,t)),
 scenes(t){let s='';for(const c of cur(t))draw(c,t);const C0=clips(),v3=v('V03')-.15,x=at;
  const lab=(a,b,l,r)=>{const o=fade(t,a,b,.25);if(o<=0)return'';const q={size:26,wt:700,op:o,fill:C.ink2};return isL()?T(LP()[0]+4,115,l,q)+T(RP()[0]+RP()[2]-4,115,r,{...q,anchor:'end'}):T(50,240,l,{...q,maxw:190})+T(50,770,r,{...q,maxw:190})};
  s+=lab(v('V01')-.4,v('V02')-.15,'You make it','Your friend opens it')+lab(v3,v('V04')-.15,'You make it','Your friend opens it');
  s+=arrow(P(t,x('V01','drops'),.9),fade(t,x('V01','drops'),x('V01','opens')+.2,.2))+arrow(P(t,x('V03','same')+.1,.7),fade(t,x('V03','same')+.1,x('V03','drawing')+.3,.2));
  const f1=C0[4],f2=C0[5];s+=box(f1,[80,322,332,140],fade(t,x('V02','choose'),f1[2],.2))+box(f2,[81,562,331,133],fade(t,f2[1]+.1,x('V02','the')-.1,.2));
  const k=C0.at(-1),p6=P(t,x('V06','whoever'),.8);if(t>=k[1]&&t<k[2]){const cr=lerp(k[5],k[6],P(t,k[1],1.1)),z=k[7][2]/cr[2];s+=`<path d="M${k[7][0]+(491-cr[0])*z} ${k[7][1]+(309-cr[1])*z}h${116*z*p6}" stroke="${C.mag}" stroke-width="7" stroke-linecap="round" opacity="${p6>0?1:0}"/>`}
  s+=plate(t,-1,v('V01')-.35,(L,cy)=>logo(W/2,L?330:760,L?760:800)+T(W/2,L?610:1060,'Cards in action',{size:L?96:104,wt:700,fam:'Bitstream Charter',anchor:'middle'})+T(W/2,L?690:1150,'A picture with a message inside',{size:L?38:42,fill:C.ink2,anchor:'middle'}));
  s+=plate(t,v('V07')-.15,TL.credits_s+.3,(L,cy)=>logo(W/2,L?250:640,L?620:760)+T(W/2,L?510:960,'Make one at',{size:L?44:50,fill:C.ink2,anchor:'middle'})+T(W/2,L?600:1050,'send.sgit.ai/tools/cards/',{size:L?72:64,wt:700,anchor:'middle',fill:C.org})+T(W/2,L?700:1150,'Making a card is free · no account · Send is a beta',{size:L?36:40,anchor:'middle'})+T(W/2,L?810:1300,'Whoever has the card can read it. Never a password.',{size:L?32:36,fill:C.ink2,anchor:'middle'}));
  return s}}})();
