require('../cap.js').run(__dirname,async({ctx,open,shot,save,dir})=>{const s=await ctx(),p=await open(s,'tools/cards/');
 await shot(p,'top','h1','h1');await p.locator('#events label',{hasText:'Birthday'}).click();await p.waitForTimeout(500);await shot(p,'event','#events','#events label:has-text("Birthday")');await shot(p,'title','#title','#title');
 const m="Cake at my place on Saturday, four o'clock. Bring the silly hat.";const cut=[0,12,26,43,m.length];for(let i=0;i<cut.length;i++){await p.fill('#text',m.slice(0,cut[i]));await p.waitForTimeout(400);await shot(p,'msg'+i,'#text','#text')}
 await shot(p,'note','#text-note','#text-note');
 for(const d of ['Saturn','Blossom','Balloon']){await p.locator('#drawings label',{hasText:d}).click();await p.waitForTimeout(700);await shot(p,'draw-'+d,'#card','#card')}
 await shot(p,'choose','#drawings','#drawings');await shot(p,'save','#save','#save');await save(p,'#save','card.png');
 const q=await open(await ctx(),'open/');await shot(q,'open0','#manual-form','#choose-picture');await q.setInputFiles('#open-picture',dir+'/cap/card.png');await q.getByText('Bring the silly hat').first().waitFor();await q.waitForTimeout(500);
 await shot(q,'opened','text=Bring the silly hat','text=Bring the silly hat');await shot(q,'anyone','text=Anyone else who has this picture','text=Anyone else who has this picture')});
