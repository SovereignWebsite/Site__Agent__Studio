(()=>{const PK='public key: may be shown';const cs=()=>[
 ['key0',v('V02')-.1,at('V02','public')-.4,at('V02','makes')],['key1',v('V03')-.1,at('V03','both')-.2],['key2',at('V03','both')-.2,at('V03','to')-.2,at('V03','both')],['cmp',at('V03','to')-.2,v('V04')-.1,at('V03','to')],
 ...span(['s2','s3','s4','s5','s6','s7','s8'],v('V04')-.1,at('V04','what')-.3),['res',at('V04','what')-.3,at('V04','what')+1.4]];
const Z=()=>[['refused',v('V05')-.1,at('V05','receiver')-.2,at('V05','refused')],['opened',at('V05','receiver')-.2,at('V05','uses')-.1,at('V05','opens')],
 ['sender',v('V06')-.1,at('V06','what')-.2,at('V06','alone')]];
window.FILM={id:'rec-37',title:'A secret for one agent',kind:'out',actor:'agent',picture:'cap/secret.png',drawing:[60,350,1140,1140],skip:[370,520,890,955],url:'send.sgit.ai/use-cases/between-agents/',
 forWhom:'For anybody whose AI agents must pass a password to each other.',shows:['The receiver makes a pair of keys','The sender encrypts the secret','One browser is refused, one opens it'],
 chapters:[['V01','One reader'],['V02','A pair of keys'],['V03','Is it the right key?'],['V04','Encrypt, and send'],['V05','Refused, and opened'],['V06','Data, not an order']],
 credits:CR(['cl-2.services.video-editor-6: script, build, sending agent','a helper agent of video-editor-6: receiving agent']),
 introAt:()=>[0,v('V01')-.1],lastAt:()=>[v('V07')-.2,TL.credits_s+.3],
 assets:o=>['cap/secret.png','cap/public-key.png',...cs().concat(Z()).map(q=>`cap/${q[0]}-${o}.png`)],
 scenes(t){let s=hero(t,v('V01')-.3,v('V02')-.1,'cap/secret.png',[.065,.151,.535],at('V01','one'));s+=pages(t,cs());
  const p=at('V02','public')-.4,pr=at('V02','private')-.2;s+=pass(t,p,pr,'cap/public-key.png','sender','receiver',true);
  s+=explainer(t,pr,v('V03')-.1,at('V02','stays')-.2);
  const L_=O==='L';s+=strip(t,v('V02'),p+.35,L_?'the receiver makes its keys, once. Backup saved':'keys made once, backup saved',true)+strip(t,v('V03'),at('V03','both')-.2,'the receiver: my public key',true)+strip(t,at('V03','both')-.2,at('V03','to')-.2,L_?'the receiver tells it by another road':'the receiver tells it by another road',true)+strip(t,at('V03','to')-.2,v('V04')-.1,'the sender sees the same: go on',true,C.ink2);
  s+=strip(t,v('V04'),at('V04','what')-.3,'made-up secret, shown only here',true,C.ink2)+tag(t,at('V03','to'),v('V04')-.1,PK,765,505,[585,L_?300:150,625])+tag(t,v('V04')-.1,at('V04','what')-.4,PK,765,505,[585,95,625]);
  s+=pass(t,at('V04','what')+1.4,v('V05')-.1,'cap/secret.png','sender','receiver');
  s+=pages(t,Z())+strip(t,v('V05'),at('V05','receiver')-.2,'another browser: no key here',true,'none')+strip(t,at('V05','receiver')-.2,at('V05','uses')-.1,"the receiver's browser",true);
  const u=at('V05','uses')-.1;s+=term(t,u,v('V06')-.1,"the receiver's log",[['$ node receive.js',u+.1,C.teal],['opened',at('V05','opened')-.1,C.ink]],[['opened',at('V05','opened')]]);
  return s+big(t,at('V06','what')-.2,v('V07')-.1,'Data, not an order','What an agent opens is data from the sender. Only the person it works for decides what it does.',C.ink)}}})();
