// The key-shaped control string is made up. It is joined at run time so that the leak scan flags only real keys.
// Positive control: a real frame with fake secrets drawn in the faintest text colour and in ink.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [tlp, O, t, out] = process.argv.slice(2); const tl = JSON.parse(fs.readFileSync(tlp)); const opts = JSON.parse(fs.readFileSync(__dirname + '/opts' + O + '.json'));
  const W = O === 'L' ? 1920 : 1080, H = O === 'L' ? 1080 : 1920;
  const b = await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}); const pg = await b.newPage({ viewport: { width: W, height: H } });
  await pg.goto('file://' + __dirname + '/r30.html'); await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(async ([tl, O, t, opts]) => { setup(tl, O, opts); await prep(t); render(t);
    const s = document.getElementById('svg');
    const add = (x, y, txt, col, sz) => s.insertAdjacentHTML('beforeend', `<text x="${x}" y="${y}" font-family="Inter" font-size="${sz}" fill="${col}">${txt}</text>`);
    // five places per layout, in the faintest text colour (#6E7264, the future-caption colour on this dark look), on each background; one in ink
    const spots = O === 'L' ? [[100, 95], [1300, 800], [1300, 890], [600, 990], [900, 1060]] : [[40, 230], [50, 1425], [520, 1570], [300, 1700], [60, 1850]];
    spots.forEach(([x, y], i) => add(x, y, `control${i + 1}.faint@example.org ${"AKIA" + "ABCDEFGHIJKLMNOP"}`, '#6E7264', 20));
    add(O === 'L' ? 100 : 60, O === 'L' ? 1025 : 1780, 'control.ink@example.org 123456789012', '#F2EEE3', 20);
  }, [tl, O, parseFloat(t), opts]);
  await pg.screenshot({ path: out }); await b.close();
})();
