// Beat 7 of not-an-ai-video, "Honest by design". 0 to 5 s: second four of Snowbird (../snowbird-page/scene.js), made
// twice when this scene loads, by two separate runs of its own create() and render(4) into two canvases. The two copies
// stand side by side, slide together and overlay (the ghost goes when they align); a scan line passes and leaves behind
// the real difference image, A minus B, pixel by pixel; the counter shows how many pixels differ. Both the image and the
// count are computed from the two canvases' pixel data on the viewer's device, never written in. 5 to 9 s: the files
// that make this film's lab scenes rise into a list, each with its SHA-256 (fetched and hashed with crypto.subtle when the
// scene loads; a file that cannot be read shows no hash), ending in one fingerprint, the SHA-256 of their hashes.
// render(t) is a pure function of t; all the heavy work happens once in create(). The picture is drawn flat on a 2D
// canvas and shown through WebGL. A lab scene component (see ../harness.js). Apache-2.0. By c.productions-notai.
import { C, FONT, MONO } from '../notai-style/tokens.js';

export const meta = {
  id: 'notai-same',
  title: 'Same code, same frame',
  beat: 'Beat 7: the same second drawn twice on this device, overlaid and compared pixel by pixel; then every file that makes the scenes, each with its SHA-256, and one fingerprint over them all.',
  seconds: 9,
  sources: [
    { title: 'newsroom.sgit.ai, "We use AI to write the film, not to be the film" (29 November 2026)', url: 'https://newsroom.sgit.ai/' },
    { title: 'This scene\'s own code', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/notai-same/scene.js' },
    { title: 'The frame compared: lab/snowbird-page/scene.js', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/snowbird-page/scene.js' },
  ],
};

// The files listed, in order: every scene file of the film, [name shown, path relative to this module]. When the film's manifest.json exists, this
// array is the one thing to replace with its list.
const FILES = [
  ['lab/notai-cover/scene.js', '../notai-cover/scene.js'],
  ['lab/notai-making/scene.js', '../notai-making/scene.js'],
  ['lab/notai-making/data.js', '../notai-making/data.js'],
  ['lab/notai-batteries/scene.js', '../notai-batteries/scene.js'],
  ['lab/notai-same/scene.js', './scene.js'],
  ['lab/notai-style/tokens.js', '../notai-style/tokens.js'],
  ['lab/snowbird-page/scene.js', '../snowbird-page/scene.js'],
  ['lab/notai-ask/scene.js', '../notai-ask/scene.js'],
  ['lab/notai-fix/scene.js', '../notai-fix/scene.js'],
  ['lab/notai-people/scene.js', '../notai-people/scene.js'],
];

const AT = 4, SW = 480, SH = 600; // second four, drawn at 480 x 600 (4:5) each time
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const win = (t, a, b) => clamp((t - a) / (b - a)), ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const step = (t) => Math.floor(t * 12 + 1e-6) / 12; // drawn elements advance at 12 a second
const fmt = (n) => n.toLocaleString('en-GB');
const T = { slide: [0.7, 1.9], scan: [2.1, 3.9], result: 3.9, out: [4.7, 5.0], rows: 5.0, rowGap: 0.15, rowIn: 0.3, bus: 7.05, print: 7.35, line: 7.8 };

// layouts in design px (720 x 1280 portrait, 1280 x 720 landscape); everything is scaled to the canvas
const LAYOUT = {
// Everything that matters sits above y 830 in portrait and y 520 in landscape: the player's captions sit below.
// nameY, hashY, busY: where a row's file name, its hash and its lead sit, below the row's top.
  P: { W: 720, H: 1280, kick: [360, 160, 'center'], A: [40, 180, 304, 380], B: [376, 180, 304, 380], lab: 600, M: [200, 180, 320, 400],
    num: [360, 722], numSize: 150, word: [360, 780], wordSize: 46, note: [360, 820],
    list: { x: 48, y: 184, rowH: 44, two: false, hashX: 440, size: 22, hashSize: 22, top: 172, bottom: 630, bus: 650, nameY: 28, hashY: 28, busY: 20 }, head: [48, 168],
    print: [48, 680], printSize: 30, tag: [[48, 752], [48, 806]], tagSize: 46 },
  L: { W: 1280, H: 720, kick: [72, 60, 'left'], A: [72, 80, 304, 380], B: [416, 80, 304, 380], lab: 504, M: [168, 76, 344, 430],
    num: [1010, 352], numSize: 150, word: [1010, 424], wordSize: 46, note: [1010, 474],
    list: { x: 72, y: 68, rowH: 33, two: false, hashX: 560, size: 22, hashSize: 22, top: 60, bottom: 404, bus: 860, nameY: 23, hashY: 23, busY: 15 }, head: [72, 56],
    print: [72, 436], printSize: 32, tag: [[72, 500]], tagSize: 48 },
};

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

export async function create({ canvas, THREE, reduced }) {
  // ---- second four of Snowbird, twice: two separate create() and render(4) runs, each into its own canvas ----
  const snowMod = await import('../snowbird-page/scene.js');
  const drawOnce = async () => {
    const sc = document.createElement('canvas'); sc.width = SW; sc.height = SH;
    const snow = await snowMod.create({ canvas: sc, THREE, reduced: false });
    snow.render(AT, SW, SH);
    const c = document.createElement('canvas'); c.width = SW; c.height = SH; const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(sc, 0, 0); const d = g.getImageData(0, 0, SW, SH).data; snow.dispose(); return { c, d };
  };
  const A = await drawOnce(), B = await drawOnce();
  // the comparison: every pixel, all four channels; the difference image marks each pixel that differs, coral
  const diff = document.createElement('canvas'); diff.width = SW; diff.height = SH;
  const dg = diff.getContext('2d'), di = dg.createImageData(SW, SH), coral = [parseInt(C.coral.slice(1, 3), 16), parseInt(C.coral.slice(3, 5), 16), parseInt(C.coral.slice(5, 7), 16)];
  const upTo = new Float64Array(SW + 1); let differ = 0; // upTo[x]: pixels that differ in columns left of x
  const col = new Uint32Array(SW);
  for (let i = 0, p = 0; i < A.d.length; i += 4, p++) {
    if (A.d[i] !== B.d[i] || A.d[i + 1] !== B.d[i + 1] || A.d[i + 2] !== B.d[i + 2] || A.d[i + 3] !== B.d[i + 3]) {
      differ++; col[p % SW]++; di.data[i] = coral[0]; di.data[i + 1] = coral[1]; di.data[i + 2] = coral[2]; di.data[i + 3] = 255;
    }
  }
  dg.putImageData(di, 0, 0); for (let x = 0; x < SW; x++) upTo[x + 1] = upTo[x] + col[x];
  const TOTAL = SW * SH;

  // ---- the files: fetched once, hashed with SHA-256 here; a file that cannot be read keeps no hash ----
  const files = await Promise.all(FILES.map(async ([name, rel]) => {
    try {
      const r = await fetch(new URL(rel, import.meta.url), { cache: 'no-store' }); if (!r.ok) throw new Error(r.status);
      return { name, hash: hex(await crypto.subtle.digest('SHA-256', await r.arrayBuffer())) };
    } catch { return { name, hash: null }; }
  }));
  const hashed = files.filter((f) => f.hash);
  const print = hashed.length ? hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(hashed.map((f) => f.hash).join('')))) : null;
  const printNote = hashed.length === files.length ? '' : ` (${hashed.length} of ${files.length} files)`;

  // ---- display: a 2D pane shown through WebGL ----
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.SRGBColorSpace;
  const pane = document.createElement('canvas'), x = pane.getContext('2d');
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), geo = new THREE.PlaneGeometry(2, 2), mat = new THREE.MeshBasicMaterial({ toneMapped: false });
  scene.add(new THREE.Mesh(geo, mat)); let tex = null, size = '';

  const font = (px, w = 700, mono = false) => `${w} ${Math.round(px)}px ${mono ? MONO : FONT}`;
  const say = (s, px0, py, { size: fs = 26, w = 600, mono = false, color = C.ink, align = 'left', max = 0, a = 1 } = {}) => {
    x.font = font(fs, w, mono); if (max) { const mw = x.measureText(s).width; if (mw > max) x.font = font(fs * max / mw, w, mono); }
    x.globalAlpha = a; x.fillStyle = color; x.textAlign = align; x.textBaseline = 'alphabetic'; x.fillText(s, px0, py); x.globalAlpha = 1; x.textAlign = 'left';
  };
  const box = (r, a = 1, dash = false) => { x.globalAlpha = a; x.lineWidth = 3; x.strokeStyle = C.ink; x.setLineDash(dash ? [12, 9] : []); x.beginPath(); x.roundRect(r[0], r[1], r[2], r[3], 12); x.stroke(); x.setLineDash([]); x.globalAlpha = 1; };
  const frame = (img, r, a = 1) => { x.save(); x.globalAlpha = a; x.beginPath(); x.roundRect(r[0], r[1], r[2], r[3], 12); x.clip(); x.drawImage(img, r[0], r[1], r[2], r[3]); x.restore(); };

  function render(time, w, h) {
    const t = reduced ? 8.9 : clamp(time, 0, meta.seconds), tq = step(t), P = h > w, L = P ? LAYOUT.P : LAYOUT.L, S = w / L.W;
    if (`${w}x${h}` !== size) {
      size = `${w}x${h}`; pane.width = w; pane.height = h; renderer.setSize(w, h, false);
      if (tex) tex.dispose(); tex = new THREE.CanvasTexture(pane); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false;
      tex.minFilter = tex.magFilter = THREE.LinearFilter; mat.map = tex; mat.needsUpdate = true;
    }
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = C.ground; x.fillRect(0, 0, w, h);
    x.setTransform(S, 0, 0, S, 0, 0);
    // the faint 8 px grid, a stronger line every 64
    x.lineWidth = 1 / S; x.strokeStyle = C.grid;
    for (const major of [false, true]) {
      x.globalAlpha = major ? 0.55 : 0.28; x.beginPath(); const s = major ? 64 : 8;
      for (let gx = 0; gx <= L.W; gx += s) if (major || gx % 64) { x.moveTo(gx, 0); x.lineTo(gx, L.H); }
      for (let gy = 0; gy <= L.H; gy += s) if (major || gy % 64) { x.moveTo(0, gy); x.lineTo(L.W, gy); }
      x.stroke();
    }
    x.globalAlpha = 1;

    // ---- part one: the same second, twice ----
    const out = ease(win(t, ...T.out)), lift = -80 * out, a1 = 1 - out;
    if (a1 > 0.001) {
      x.save(); x.translate(0, lift);
      const m = ease(win(t, ...T.slide)), ra = L.A.map((v, i) => lerp(v, L.M[i], m)), rb = L.B.map((v, i) => lerp(v, L.M[i], m));
      say(`Snowbird, second ${AT}, drawn twice`, L.kick[0], L.kick[1], { size: 28, w: 600, color: C.slate, align: L.kick[2], a: a1 });
      // the scan: left of the line, the picture is replaced by the difference image (A minus B)
      const sc = win(t, ...T.scan), sx = lerp(L.M[0], L.M[0] + L.M[2], sc);
      if (sc <= 0) {
        frame(A.c, ra, a1); frame(B.c, rb, a1 * lerp(1, 0.5, m)); // B half seen through as it comes over A: the ghost is any difference
        box(ra, a1); box(rb, a1, m > 0.02 && m < 0.98);
      } else {
        const M = L.M; if (sc < 1) { frame(A.c, M, a1); frame(B.c, M, a1 * 0.5); } // once the scan has passed, only A minus B is left
        x.save(); x.beginPath(); x.roundRect(M[0], M[1], M[2], M[3], 12); x.clip(); x.beginPath(); x.rect(M[0], M[1], sx - M[0], M[3]); x.clip();
        x.globalAlpha = a1; x.fillStyle = C.ground; x.fillRect(M[0], M[1], M[2], M[3]);
        x.lineWidth = 1 / S; x.strokeStyle = C.grid; x.globalAlpha = 0.28 * a1; x.beginPath(); for (let gy = Math.ceil(M[1] / 8) * 8; gy < M[1] + M[3]; gy += 8) { x.moveTo(M[0], gy); x.lineTo(M[0] + M[2], gy); } for (let gx = Math.ceil(M[0] / 8) * 8; gx < M[0] + M[2]; gx += 8) { x.moveTo(gx, M[1]); x.lineTo(gx, M[1] + M[3]); } x.stroke();
        x.globalAlpha = a1; x.imageSmoothingEnabled = false; x.drawImage(diff, M[0], M[1], M[2], M[3]); x.imageSmoothingEnabled = true; x.restore();
        box(M, a1);
        if (sc < 1) { x.globalAlpha = a1; x.fillStyle = C.ink; x.fillRect(sx - 1.5, M[1] - 14, 3, M[3] + 28); x.fillStyle = C.amber; x.fillRect(sx - 9, M[1] - 22, 18, 12); x.strokeStyle = C.ink; x.lineWidth = 2; x.strokeRect(sx - 9, M[1] - 22, 18, 12); x.globalAlpha = 1; }
        // the label of the empty picture, once the scan has passed its corner
        say('A − B', M[0] + 18, M[1] + 40, { size: 28, w: 700, mono: true, color: C.slate, a: a1 * win(sc, 0.3, 0.4) });
        if (!differ) say('nothing left', M[0] + M[2] / 2, M[1] + M[3] / 2 + 10, { size: 32, w: 700, color: C.slate, align: 'center', a: a1 * win(tq, T.result, T.result + 0.2) });
      }
      // under each copy, which run drew it, until they meet
      const la = a1 * (1 - win(t, T.slide[0], T.slide[0] + 0.4));
      if (la > 0.01) {
        say('drawn once', L.A[0] + L.A[2] / 2, L.lab, { size: 28, w: 600, color: C.slate, align: 'center', a: la });
        say('drawn again', L.B[0] + L.B[2] / 2, L.lab, { size: 28, w: 600, color: C.slate, align: 'center', a: la });
      }
      // the counter: the pixels that differ in the columns the scan has passed (the device's own count)
      const cw0 = win(tq, T.scan[0] - 0.1, T.scan[0] + 0.15), ca = a1 * cw0, wa = a1 * (1 - cw0);
      if (wa > 0.01) { // the empty slot the count will fill
        x.globalAlpha = wa; x.lineWidth = 3; x.strokeStyle = C.ink; x.setLineDash([12, 9]); x.beginPath(); x.roundRect(L.num[0] - 60, L.num[1] - 122, 120, 134, 12); x.stroke(); x.setLineDash([]); x.globalAlpha = 1;
        say('?', L.num[0], L.num[1] - 14, { size: 96, w: 800, color: C.slate, align: 'center', a: wa });
        say('pixels different', L.word[0], L.word[1], { size: L.wordSize, w: 700, color: C.slate, align: 'center', a: wa });
      }
      if (ca > 0.01) {
        const k = Math.floor(clamp(step(sc)) * SW + 1e-6), n = Math.round(upTo[k]), s = fmt(n), done = t >= T.result;
        x.font = font(L.numSize, 800); let nw = x.measureText(s).width; const maxW = P ? 600 : 520, fs = nw > maxW ? L.numSize * maxW / nw : L.numSize; x.font = font(fs, 800); nw = x.measureText(s).width;
        if (done && !differ) { x.globalAlpha = ca; x.fillStyle = C.amber; x.fillRect(L.num[0] - nw / 2 - fs * 0.14, L.num[1] - fs * 0.8, nw + fs * 0.28, fs * 0.92); x.globalAlpha = 1; }
        say(s, L.num[0], L.num[1], { size: fs, w: 800, color: done && differ ? C.coral : C.ink, align: 'center', a: ca });
        say(n === 1 ? 'pixel different' : 'pixels different', L.word[0], L.word[1], { size: L.wordSize, w: 700, align: 'center', a: ca });
        say(done ? `of ${fmt(TOTAL)}, counted by the device that drew it` : `comparing ${fmt(TOTAL)} pixels…`, L.note[0], L.note[1], { size: 26, w: 500, color: C.slate, align: 'center', a: ca, max: P ? 620 : 500 });
      }
      x.restore();
    }

    // ---- part two: every file listed ----
    if (t >= T.rows - 0.05) {
      const Ls = L.list, ha = win(tq, T.rows - 0.05, T.rows + 0.2);
      say(`The files that make these scenes · SHA-256 by the device that drew it`, L.head[0], L.head[1], { size: 24, w: 600, color: C.slate, max: L.W - L.head[0] * 2, a: ha });
      x.save(); x.beginPath(); x.rect(0, Ls.top, L.W, Ls.bottom - Ls.top); x.clip();
      files.forEach((f, i) => {
        const t0 = T.rows + i * T.rowGap, k = ease(win(tq, t0, t0 + T.rowIn)); if (k <= 0) return;
        const y = Ls.y + i * Ls.rowH + (1 - k) * 40;
        say(f.name, Ls.x, y + Ls.nameY, { size: Ls.size, w: 600, mono: true, a: k });
        const hx = Ls.two ? Ls.x + Ls.hashX - Ls.x + 0 : Ls.hashX, hy = y + Ls.hashY;
        if (f.hash) { const nc = Math.floor(clamp((tq - t0 - 0.2) * 36, 0, 12)); say(`${Ls.two ? 'sha256 ' : ''}${f.hash.slice(0, nc)}`, Ls.two ? Ls.x + 24 : hx, hy, { size: Ls.hashSize, w: 500, mono: true, color: C.slate }); }
        else say('could not be read: no hash', Ls.two ? Ls.x + 24 : hx, hy, { size: Ls.hashSize, w: 500, mono: true, color: C.coral, a: win(tq, t0 + 0.2, t0 + 0.3) });
        x.globalAlpha = 0.9; x.fillStyle = C.grid; x.fillRect(Ls.x, y + Ls.rowH - 8, L.W - Ls.x * 2, 1.5); x.globalAlpha = 1;
      });
      x.restore();
      // the leads: each hash, once computed, joins one ink bus that runs down into the fingerprint
      x.lineWidth = 3; x.strokeStyle = C.ink; x.fillStyle = C.ink; x.lineCap = 'square';
      x.font = font(Ls.hashSize, 500, true); const hw = x.measureText(`${Ls.two ? 'sha256 ' : ''}${'0'.repeat(12)}`).width, hx0 = (Ls.two ? Ls.x + 24 : Ls.hashX) + hw + 14;
      const fy = L.print[1] - L.printSize * 0.3; let lastY = null, firstY = null;
      files.forEach((f, i) => {
        if (!f.hash) return; const t0 = T.rows + i * T.rowGap + 0.55, k = win(tq, t0, t0 + 0.17); if (k <= 0) return;
        const y = Ls.y + i * Ls.rowH + Ls.busY; x.beginPath(); x.moveTo(hx0, y); x.lineTo(lerp(hx0, Ls.bus, k), y); x.stroke();
        if (k >= 1) { lastY = y; if (firstY === null) firstY = y; x.beginPath(); x.arc(Ls.bus, y, 5, 0, Math.PI * 2); x.fill(); }
      });
      if (firstY !== null) { x.beginPath(); x.moveTo(Ls.bus, firstY); x.lineTo(Ls.bus, lastY); x.stroke(); }
      let printEnd = 0;
      if (print) { x.font = font(L.printSize, 700, true); printEnd = L.print[0] + x.measureText('fingerprint: ' + print.slice(0, 16)).width + 24; }
      const kb = win(tq, T.bus, T.print);
      if (print && kb > 0 && lastY !== null) {
        const down = fy - lastY, across = Ls.bus - printEnd, d = (down + across) * kb;
        x.beginPath(); x.moveTo(Ls.bus, lastY); x.lineTo(Ls.bus, lastY + Math.min(down, d)); if (d > down) x.lineTo(Ls.bus - (d - down), fy); x.stroke();
        if (kb >= 1) { x.beginPath(); x.moveTo(printEnd - 2, fy); x.lineTo(printEnd + 14, fy - 9); x.lineTo(printEnd + 14, fy + 9); x.closePath(); x.fill(); }
      }
      // the fingerprint: one SHA-256 over all the hashes above, on the amber marker
      if (print && tq >= T.print) {
        const nc = Math.floor(clamp((tq - T.print) * 48, 0, 16)), lead = 'fingerprint: ', fs = L.printSize;
        x.font = font(fs, 700, true); const lw = x.measureText(lead).width, cw = x.measureText(print.slice(0, 16)).width;
        x.fillStyle = C.amber; x.fillRect(L.print[0] + lw - 8, L.print[1] - fs * 0.86, (cw + 16) * nc / 16, fs * 1.14);
        say(lead, L.print[0], L.print[1], { size: fs, w: 700, mono: true });
        say(print.slice(0, nc), L.print[0] + lw, L.print[1], { size: fs, w: 700, mono: true, color: C.fillText });
        if (printNote) say(printNote, L.print[0] + lw + cw + 20, L.print[1], { size: 24, w: 500, color: C.slate });
      }
      const ta = win(tq, T.line, T.line + 0.25), lines = L.tag.length > 1 ? ['Every file listed.', 'Every fact sourced.'] : ['Every file listed. Every fact sourced.'];
      lines.forEach((s, i) => say(s, L.tag[i][0], L.tag[i][1] + (1 - ta) * 16, { size: L.tagSize, w: 800, a: ta, max: L.W - L.tag[i][0] * 2 }));
    }
    tex.needsUpdate = true; renderer.render(scene, cam);
  }
  return { render, dispose() { if (tex) tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); }, differ, files, print };
}
