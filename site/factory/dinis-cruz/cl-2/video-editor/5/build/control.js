// Positive control: a real frame with fake secrets drawn in the faintest text colour and in ink.
// The key-shaped control text is made up, and joined at run time so that leak scans do not flag this file.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [tlp, O, t, out, mode = 'dark'] = process.argv.slice(2); const tl = JSON.parse(fs.readFileSync(tlp)); const opts = JSON.parse(fs.readFileSync(__dirname + '/opts' + O + '.json'));
  const W = O === 'L' ? 1920 : 1080, H = O === 'L' ? 1080 : 1920;
  const b = await chromium.launch({args:['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}); const pg = await b.newPage({ viewport: { width: W, height: H } });
  await pg.goto('file://' + __dirname + '/series.html'); await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(async ([tl, O, t, opts, mode]) => { setup(tl, O, opts); await prep(t); render(t);
    const s = document.getElementById('svg');
    const add = (x, y, txt, col, sz) => s.insertAdjacentHTML('beforeend', `<text x="${x}" y="${y}" font-family="Inter" font-size="${sz}" fill="${col}">${txt}</text>`);
    // the faintest text colours in these films: coming caption words and small notes on the dark ground, muted page text (#8892A0) on a light page
    const L = O === 'L', dark = mode === 'dark', col = dark ? '#A08FA6' : '#8892A0';
    if (!dark) s.insertAdjacentHTML('beforeend', `<rect x="${L ? 60 : 40}" y="${L ? 120 : 300}" width="${L ? 1100 : 1000}" height="${L ? 800 : 900}" fill="#FFFFFF"/>`);
    const spots = L ? (dark ? [[100, 95], [1330, 700], [1330, 800], [600, 1000], [860, 1060]] : [[80, 170], [500, 300], [90, 480], [480, 690], [100, 890]])
      : (dark ? [[40, 60], [60, 1425], [420, 1560], [300, 1700], [60, 1890]] : [[60, 350], [400, 520], [70, 740], [380, 960], [80, 1170]]);
    spots.forEach(([x, y], i) => add(x, y, `control${i + 1}.faint@example.org ${"AK" + "IAABCDEFGHIJKLMNOP"}`, col, dark ? 20 : 16));
    add(L ? 100 : 60, L ? (dark ? 1025 : 600) : (dark ? 1780 : 850), 'control.ink@example.org 123456789012', dark ? '#FFEFCF' : '#23283A', dark ? 20 : 16);
  }, [tl, O, parseFloat(t), opts, mode]);
  await pg.screenshot({ path: out }); await b.close();
})();
