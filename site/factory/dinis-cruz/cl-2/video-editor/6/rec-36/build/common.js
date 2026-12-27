// helpers for the two films between agents
const VB=id=>v(id)-.2;
function plate(op){const g=G(),q=X();q.save();q.globalAlpha=op;q.fillStyle=C.dark;q.beginPath();q.roundRect(g.x,g.y,g.w,g.h,O==='L'?18:0);q.fill();q.restore()}
// terminal: lines [text, start time, colour], wrapped as a terminal does; lit: [phrase, time]
function term(t,a,b,title,lines,lit=[]){const op=fade(t,a,b,.3);if(op<=0)return'';plate(op);const g=G(),L_=O==='L',sz=L_?32:36,x=g.x+48,cw=sz*.6,max=Math.floor((g.w-96)/cw);let y=g.y+150,s=`<g opacity="${op}">`;
  s+=[0,1,2].map(i=>`<circle cx="${g.x+56+i*34}" cy="${g.y+48}" r="10" fill="${[C.mag,C.org,C.teal][i]}"/>`).join('')+T(g.x+180,g.y+57,title,{size:26,fill:C.ink2,wt:600});
  for(const [txt,ts,col] of lines){if(t<ts)break;const out=[];let cur='';for(const w of txt.split(' ')){if((cur+' '+w).length>max&&cur){out.push(cur);cur=w}else cur=cur?cur+' '+w:w}out.push(cur);
    for(const l of out){for(const [ph,tp] of lit){const i=l.indexOf(ph);if(i>=0)s+=`<rect x="${x+i*cw-8}" y="${y-sz}" width="${ph.length*cw+16}" height="${sz*1.36}" rx="8" fill="${C.mag}" opacity="${P(t,tp,.3)}"/>`}
      s+=`<text xml:space="preserve" x="${x}" y="${y}" font-family="JetBrains Mono" font-size="${sz}" font-weight="500" fill="${col||C.ink}">${esc(l)}</text>`;y+=sz*1.6}y+=sz*.6}
  return s+'</g>'}
// the agent's own script step, under the page
function strip(t,a,b,txt,top,col){const op=fade(t,a,b,.2);if(op<=0)return'';const g=G(),h=O==='L'?96:120,y=top?g.y:g.y+g.h-h,sz=O==='L'?27:27;return`<g opacity="${op}"><rect x="${g.x}" y="${y}" width="${g.w}" height="${h}" fill="${C.dark}"/>`+(col==='none'?'':who(g.x+66,y+h/2+14,.62,col||acc()))+`<text xml:space="preserve" x="${g.x+(col==='none'?40:130)}" y="${y+h/2+9}" font-family="JetBrains Mono" font-size="${sz}" font-weight="600" fill="${C.ink}">${esc(txt)}</text></g>`}
function big(t,a,b,h1,l1,col){const op=fade(t,a,b,.3);if(op<=0)return'';plate(op);const g=G(),L_=O==='L',x=g.x+g.w/2,n=wrap(h1,g.w-160,L_?70:76).length,y=g.y+g.h/2-n*45;return`<g opacity="${op}">`+T(x,y,h1,{size:L_?70:76,wt:700,fam:'Bitstream Charter',anchor:'middle',maxw:g.w-160,lh:1.15,fill:col||C.ink})+T(x,y+n*88+10,l1,{size:L_?36:42,anchor:'middle',maxw:g.w-200,fill:C.ink2})+'</g>'}
// a picture going from agent to agent; back: from the right one to the left one
function pass(t,a,b,src,l,r,back){const op=fade(t,a,b);if(op<=0)return'';const g=G(),L_=O==='L',pw=L_?280:330,x0=g.x+g.w*.2,x1=g.x+g.w*.8,yy=g.y+g.h*.42,m0=P(t,a+.35,Math.max(.8,Math.min(1.6,(b-a)*.5))),m=back?1-m0:m0;
  const s=`<g opacity="${op}">`+who(x0,yy+pw*.62+150,1.5,C.ink2)+who(x1,yy+pw*.62+150,1.5,acc())+T(x0,yy+pw*.62+260,l,{size:L_?34:38,anchor:'middle',wt:600})+T(x1,yy+pw*.62+260,r,{size:L_?34:38,anchor:'middle',wt:600})+'</g>';img(src,x0+(x1-x0)*m-pw/2,yy-pw*.75,pw,pw*1.25,op);return s}
function hero(t,a,b,src,box,tb){const op=fade(t,a,b);if(op<=0)return'';const g=G(),h=g.h-(O==='L'?0:40),w=h*.8,x=g.x+(g.w-w)/2,y=g.y+(g.h-h)/2;img(src,x,y,w,h,op);if(!box)return'';return`<rect x="${x+w*box[0]}" y="${y+h*box[1]}" width="${w*box[2]*P(t,tb,.5)}" height="6" rx="3" fill="${C.mag}" opacity="${fade(t,tb,b)}"/>`}
const pages=(t,A)=>A.map(([n,p,q,hl],i)=>page(t,p-.12,q+.12,`cap/${n}-${O}.png`,{f:.24,cut:!!A[i+1]&&A[i+1][1]===q,hl:hl?RECTS[`${n}-${O}`]:null,ha:hl})).join('');
const span=(ns,a,b)=>ns.map((n,i)=>[n,a+(b-a)*i/ns.length,a+(b-a)*(i+1)/ns.length]);
const CR=a=>[['People',['Dinis Cruz: the idea']],['Agents',[...a,'cl-2.services.video-editor-5: the series look','cl-2.services.video: check, voice and music','cl-2.send.conductor: check of the claims']],['Platforms',['send.sgit.ai: the pages shown, v0.2.32 beta','ElevenLabs: voice and music']]];
// a small note of the film's own on a page: x, y in page pixels; crop origin [x, y] and width of the capture
function tag(t,a,b,txt,x,y,c){const op=fade(t,a,b,.2);if(op<=0)return'';const g=G(),k=g.w/c[2],X0=g.x+(x-c[0])*k,Y0=g.y+(y-c[1])*k,w=txt.length*(O==='L'?15.5:14)+40;return`<g opacity="${op}"><rect x="${X0}" y="${Y0-30}" width="${w}" height="44" rx="22" fill="${C.dark}"/>`+T(X0+w/2,Y0+1,txt,{size:O==='L'?26:24,wt:600,anchor:'middle',fill:C.teal})+'</g>'}
