// node render.js <timeline.json> <L|P> <mode: stills|video> <out> [opts.json] [start end]
const { chromium } = require('playwright');
const fs = require('fs'); const { spawn } = require('child_process');
(async () => {
  const [tlp, O, mode, out, optp, a0, a1] = process.argv.slice(2);
  const tl = JSON.parse(fs.readFileSync(tlp)); const opts = optp && optp !== '-' ? JSON.parse(fs.readFileSync(optp)) : {};
  const W = O === 'L' ? 1920 : 1080, H = O === 'L' ? 1080 : 1920;
  const b = await chromium.launch({args:['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}); const pg = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await pg.goto('file://' + __dirname + '/series.html'); await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(([tl, O, opts]) => { setup(tl, O, opts); }, [tl, O, opts]);
  if (mode === 'stills') {
    const times = JSON.parse(a0);
    for (const t of times) { await pg.evaluate(async t => { await prep(t); render(t); }, t); await pg.screenshot({ path: `${out}_${O}_${String(t).replace('.', '_')}.png` }); }
  } else {
    const fps = 30, s = parseFloat(a0 || 0), e = parseFloat(a1 || tl.total);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p', '-g', '60', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const n0 = Math.round(s * fps), n1 = Math.round(e * fps);
    for (let n = n0; n < n1; n++) { await pg.evaluate(async t => { await prep(t); render(t); }, n / fps);
      const buf = await pg.screenshot({ type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await b.close();
})();
