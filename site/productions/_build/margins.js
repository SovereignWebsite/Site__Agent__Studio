// Opt-in check, 3 Dec 2026 (Dinis Cruz: the picture must fill the whole canvas, not sit "almost like a video inside a video"):
// does a scene's drawn content leave more than about 10% empty margin on any side?
//   node _build/margins.js <production> <version> [--strict] [--limit 10] [port]
// Serve site/ first:  python3 -m http.server 8770 -d site
// For each component scene of the version it renders the scene alone in the lab (no captions, label or brand: those are the player's, and the safe area
// is for them), at three moments, finds the box of everything that differs from the scene's own background (taken per row from its left and right
// edges), and reports the empty margin on each side as a percentage of that side. A side over the limit is flagged. It is a heuristic: a soft
// glow near an edge counts as content; a scene flagged here is for a person to look at, so it warns and exits 0 unless --strict is given.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const args = process.argv.slice(2).filter((a) => !a.startsWith('--') || ['--strict'].includes(a)); const strict = process.argv.includes('--strict');
  const li = process.argv.indexOf('--limit'); const limit = li > 0 ? +process.argv[li + 1] : 10;
  const pos = args.filter((a, i) => !(process.argv[process.argv.indexOf('--limit') + 1] === a && li > 0)); const [pid, ver, port = '8770'] = pos;
  if (!pid || !ver) { console.error('usage: node margins.js <production> <version> [--strict] [--limit 10] [port]'); process.exit(2); }
  const P = JSON.parse(fs.readFileSync(path.join(__dirname, '..', pid, ver, 'scenes.json'), 'utf8')); const portrait = P.format && P.format.h > P.format.w;
  const comps = P.scenes.filter((s) => s.component);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await b.newPage({ viewport: { width: 1320, height: portrait ? 1500 : 900 } }); const measure = await b.newPage();
  const rows = []; let flagged = 0;
  for (const s of comps) {
    await page.goto(`http://localhost:${port}/productions/lab/?scene=${s.component}${portrait ? '&portrait=1' : ''}`);
    try { await page.waitForSelector('[data-lab][data-ready]', { timeout: 30000 }); } catch { rows.push({ id: s.id, err: 'did not load' }); continue; }
    const span = s.span || [0, s.seconds || 6]; const box = { l: 1, r: 1, t: 1, b: 1 };
    for (const f of [0.3, 0.6, 0.93]) {
      await page.evaluate((x) => window.__seek(+x), span[0] + (span[1] - span[0]) * f); await page.waitForTimeout(150);
      const png = (await page.locator('canvas').first().screenshot()).toString('base64');
      const m = await measure.evaluate(async (b64) => {
        const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode(); const w = img.width, h = img.height;
        const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, w, h).data;
        const e = Math.max(2, Math.round(w * 0.02)); const bg = []; const med = (a) => a.sort((p, q) => p - q)[a.length >> 1];
        for (let y = 0; y < h; y++) { const px = [[], [], []]; for (const xx of [...Array(e).keys(), ...Array.from({ length: e }, (_, k) => w - 1 - k)]) for (let k = 0; k < 3; k++) px[k].push(d[(y * w + xx) * 4 + k]); bg.push(px.map(med)); }
        const rowHas = new Uint16Array(h), colHas = new Uint16Array(w);
        for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) { const i = (y * w + xx) * 4; if (Math.abs(d[i] - bg[y][0]) + Math.abs(d[i + 1] - bg[y][1]) + Math.abs(d[i + 2] - bg[y][2]) > 24) { rowHas[y]++; colHas[xx]++; } }
        const first = (a) => a.findIndex((v) => v >= 2), last = (a) => { for (let i = a.length - 1; i >= 0; i--) if (a[i] >= 2) return i; return -1; };
        const t = first(rowHas), bt = last(rowHas), l = first(colHas), r = last(colHas);
        if (t < 0) return { empty: true };
        return { l: l / w, r: (w - 1 - r) / w, t: t / h, b: (h - 1 - bt) / h };
      }, png);
      if (m.empty) continue; box.l = Math.min(box.l, m.l); box.r = Math.min(box.r, m.r); box.t = Math.min(box.t, m.t); box.b = Math.min(box.b, m.b);
    }
    const pc = (v) => Math.round(v * 100); const row = { id: s.id, component: s.component, l: pc(box.l), r: pc(box.r), t: pc(box.t), b: pc(box.b) };
    row.flag = ['l', 'r', 't', 'b'].filter((k) => row[k] > limit); if (row.flag.length) flagged++; rows.push(row);
  }
  console.log(`${pid} ${ver}: empty margin of each scene's drawn content (left/right/top/bottom, % of that side; limit ${limit}%)`);
  for (const r of rows) console.log(r.err ? `  ${r.id}: ${r.err}` : `  ${r.flag.length ? 'FLAG' : 'ok  '} ${r.id.padEnd(22)} L${String(r.l).padStart(3)} R${String(r.r).padStart(3)} T${String(r.t).padStart(3)} B${String(r.b).padStart(3)}${r.flag.length ? '   over the limit: ' + r.flag.map((k) => ({ l: 'left', r: 'right', t: 'top', b: 'bottom' })[k]).join(', ') : ''}`);
  console.log(`${flagged} of ${comps.length} component scenes flagged`); await b.close(); process.exit(strict && flagged ? 1 : 0);
})();
