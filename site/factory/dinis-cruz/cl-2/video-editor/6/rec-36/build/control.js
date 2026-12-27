// The key-shaped control string is made up. It is joined at run time so that the leak scan flags only real keys.
// Positive control: a real frame with fake secrets drawn in the film's faintest colours, on its dark and light grounds. node control.js <timeline> <L|P> <t> <out> <spots json>
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const [tlp, O, t, out, sp] = process.argv.slice(2), tl = JSON.parse(fs.readFileSync(tlp)), opts = JSON.parse(fs.readFileSync('opts.json'));
  const W = O === 'L' ? 1920 : 1080, H = O === 'L' ? 1080 : 1920, b = await chromium.launch({args:['--allow-file-access-from-files']}), pg = await b.newPage({ viewport: { width: W, height: H } });
  await pg.goto('file://' + process.cwd() + '/series.html'); await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(async ([tl, O, t, opts, sp]) => { setup(tl, O, opts); await prep(t); render(t);
    sp.forEach(([x, y, c], i) => document.getElementById('svg').insertAdjacentHTML('beforeend', `<text x="${x}" y="${y}" font-family="Inter" font-size="20" fill="${c}">control${i + 1}.faint@example.org ${"AKIA" + "ABCDEFGHIJKLMNOP"}</text>`)); }, [tl, O, +t, opts, JSON.parse(sp)]);
  await pg.screenshot({ path: out }); await b.close(); })();
