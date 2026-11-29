// Beat 3 of not-an-ai-video, "You're right to ask". 0 to 1 s: the tablet from beat 2 shrinks to a corner and stays
// there, quiet. 0.3 to 2.3 s: a wall of four server racks draws itself on the paper (guides, then ink outlines traced by
// a small cursor, then the units, then a flat ink fill), with a coral energy meter standing beside it on the same floor.
// 2.2 to 7.0 s: frames leave the wall one by one as small flat coral cards, faster and faster, each from a unit whose
// light turns coral and stays coral; every card that lands fills one notch of the meter, so the wall reddens and the
// meter climbs together: every frame costs, and it adds up. On screen: "AI video burns energy." then "You're right to
// ask." with "right" on an amber marker. No numbers. render(t) is a pure function of t; the picture is drawn flat on a
// 2D canvas and shown through WebGL. A lab scene component (see ../harness.js). Apache-2.0. By c.productions-notai.
import { C, FONT } from '../notai-style/tokens.js';

export const meta = {
  id: 'notai-ask',
  title: "You're right to ask",
  beat: "Beat 3: a wall of server racks drawn in ink sends out frames one by one as coral cards, and a coral meter climbs a notch for every frame that leaves; the tablet from the last beat waits, quiet, in a corner.",
  seconds: 8,
  sources: [
    { title: 'Hugging Face, How Much Power does a SOTA Open Video Model Use?', url: 'https://huggingface.co/blog/jdelavande/text-to-video-energy-cost' },
  ],
};

// Steps and helpers.
const FPS = 12, q = (x) => Math.floor(x * FPS + 1e-6) / FPS, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (u) => u * u * (3 - 2 * u), lerp = (a, b, k) => a + (b - a) * k, TAU = Math.PI * 2;
const steps = (t, t0) => Math.floor((t - t0) * FPS + 1e-6); // whole steps since t0 (negative before)

// The wall and the frames.
const RACKS = 4, UNITS = 10, N = 36, CCOLS = 9, CROWS = 4;
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const ORDER = (() => { const r = prng(20261129), a = [...Array(RACKS * UNITS).keys()]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, N); })();
// Timeline (seconds).
const T = { shrink: [0, 0.9], guides: 0.25, rack0: 0.45, rackGap: 0.25, trace: 8, meter: 1.5, line1: 1.9, line2: 5.3, marker: 5.9 };
const EMIT = [...Array(N).keys()].map((i) => 2.2 + 4.6 * Math.pow(i / (N - 1), 0.72)); // a card every 0.4 s at first, every 0.08 s at the end
const BLINK = 2, OUT = 2, FLY = 5, LANDS = BLINK + OUT + FLY;                       // steps: light turns coral, card slides out, card flies

function layout(w, h) {
  if (h >= w) {
    const s = w / 720;
    return { P: true, s,
      tab0: { x: 60, y: 300, w: 600, h: 424, r: 46 }, tab1: { x: 40, y: 144, w: 136, h: 96, r: 16 },
      wall: { x: 40, y: 272, w: 496, h: 280, gap: 16, head: 24, foot: 0 }, meter: { x: 592, y: 272, w: 72, h: 280 },
      floor: { x0: 24, x1: 696, y: 552 }, cards: { x: 40, y: 576, w: 640, gap: 8, rg: 8, ch: 32 },
      l1: { x: 40, y: 792, size: 48, max: 640 }, l2: { x: 40, y: 868, size: 66, max: 640 } }; // all above y 900: the player's captions sit below
  }
  const s = h / 720;
  return { P: false, s,
    tab0: { x: 280, y: 120, w: 720, h: 480, r: 46 }, tab1: { x: 1096, y: 48, w: 144, h: 100, r: 16 },
    wall: { x: 56, y: 96, w: 432, h: 256, gap: 16, head: 24, foot: 0 }, meter: { x: 528, y: 96, w: 56, h: 256 },
    floor: { x0: 40, x1: 616, y: 352 }, cards: { x: 56, y: 380, w: 528, gap: 8, rg: 8, ch: 28 }, // all above y 520
    l1: { x: 656, y: 336, size: 52, max: 584 }, l2: { x: 656, y: 424, size: 72, max: 584 } };
}

function font(px, weight = 700) { return `${weight} ${Math.round(px)}px ${FONT}`; }
function rectPath(x, X, Y, W, H, f) { // trace the outline clockwise from the top-left; returns the tip
  const per = 2 * (W + H); let d = per * clamp(f); x.beginPath(); x.moveTo(X, Y);
  const legs = [[W, 0], [0, H], [-W, 0], [0, -H]]; let px = X, py = Y;
  for (const [dx, dy] of legs) { const len = Math.abs(dx + dy), k = Math.min(1, d / len); px += dx * k; py += dy * k; x.lineTo(px, py); d -= len; if (d <= 0) break; }
  return [px, py];
}
function cursor(x, X, Y, s) { // a small ink pointer at the tip of the stroke
  x.save(); x.translate(X, Y); x.fillStyle = C.ink; x.strokeStyle = C.ground; x.lineWidth = 1.5 * s; x.beginPath();
  x.moveTo(0, 0); x.lineTo(0, 17 * s); x.lineTo(4.5 * s, 12.5 * s); x.lineTo(8 * s, 19 * s); x.lineTo(10.5 * s, 18 * s); x.lineTo(7.5 * s, 11.5 * s); x.lineTo(13 * s, 11.5 * s); x.closePath(); x.stroke(); x.fill(); x.restore();
}

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cv = document.createElement('canvas'), x = cv.getContext('2d');
  let tex = new THREE.CanvasTexture(cv);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), geo = new THREE.PlaneGeometry(2, 2), mat = new THREE.MeshBasicMaterial();
  const setTex = () => { tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false; mat.map = tex; mat.needsUpdate = true; };
  setTex(); scene.add(new THREE.Mesh(geo, mat));

  function draw(t, w, h) {
    const L = layout(w, h), s = L.s, S = (v) => v * s, lw = 3 * s, tq = q(t);
    x.setTransform(1, 0, 0, 1, 0, 0); x.setLineDash([]); x.globalAlpha = 1; x.lineJoin = 'miter'; x.lineCap = 'butt';
    x.fillStyle = C.ground; x.fillRect(0, 0, w, h);
    // The faint 8 px grid (decorative), every fourth line a little firmer.
    for (const [step, a] of [[8, 0.18], [32, 0.45]]) {
      x.strokeStyle = C.grid; x.lineWidth = 1; x.globalAlpha = a; x.beginPath();
      for (let gx = 0; gx <= w; gx += step * s) { x.moveTo(Math.round(gx) + 0.5, 0); x.lineTo(Math.round(gx) + 0.5, h); }
      for (let gy = 0; gy <= h; gy += step * s) { x.moveTo(0, Math.round(gy) + 0.5); x.lineTo(w, Math.round(gy) + 0.5); }
      x.stroke();
    }
    x.globalAlpha = 1;

    const W = L.wall, rw = (W.w - W.gap * (RACKS - 1)) / RACKS, uh = (W.h - W.head - W.foot) / UNITS;
    const unitRect = (k) => { const r = Math.floor(k / UNITS), u = k % UNITS; return [S(W.x + r * (rw + W.gap)) , S(W.y + W.head + u * uh), S(rw), S(uh)]; };
    const C0 = L.cards, cw = (C0.w - C0.gap * (CCOLS - 1)) / CCOLS;
    const cardRect = (i) => { const col = i % CCOLS, row = Math.floor(i / CCOLS); return [S(C0.x + col * (cw + C0.gap)), S(C0.y + row * (C0.ch + C0.rg)), S(cw), S(C0.ch)]; };

    // Construction guides: where the racks, the meter and the frames will go, in the grid colour.
    if (tq >= T.guides) {
      x.strokeStyle = C.grid; x.lineWidth = 1.5 * s; x.setLineDash([S(6), S(6)]);
      for (let r = 0; r < RACKS; r++) x.strokeRect(S(W.x + r * (rw + W.gap)), S(W.y), S(rw), S(W.h));
      x.strokeRect(S(L.meter.x), S(L.meter.y), S(L.meter.w), S(L.meter.h));
      x.setLineDash([]); x.lineWidth = 1 * s;
      for (let i = 0; i < N; i++) { const [cx, cy, cW, cH] = cardRect(i); x.strokeRect(cx, cy, cW, cH); }
    }

    // The floor the wall and the meter stand on.
    if (tq >= T.guides) {
      const f = clamp((steps(tq, T.guides) + 1) / 6), F = L.floor;
      x.strokeStyle = C.ink; x.lineWidth = lw; x.beginPath(); x.moveTo(S(F.x0), S(F.y)); x.lineTo(S(lerp(F.x0, F.x1, f)), S(F.y)); x.stroke();
    }

    // The racks: outline traced, then units ruled top to bottom, then filled ink from the bottom up.
    const used = new Map(); ORDER.forEach((k, i) => used.set(k, i));
    for (let r = 0; r < RACKS; r++) {
      const t0 = T.rack0 + r * T.rackGap, st = steps(tq, t0); if (st < 0) continue;
      const rx = S(W.x + r * (rw + W.gap)), ry = S(W.y), RW = S(rw), RH = S(W.h);
      const traceF = (st + 1) / T.trace, unitsShown = clamp(st - T.trace + 1, 0, UNITS), fillSt = st - T.trace - UNITS;
      if (fillSt >= 0) { const fh = RH * clamp((fillSt + 1) / 3); x.fillStyle = C.ink; x.fillRect(rx, ry + RH - fh, RW, fh); }
      const inked = fillSt >= 2;
      // header vents and unit rules
      x.strokeStyle = inked ? C.ground : C.ink; x.lineWidth = 2 * s;
      if (unitsShown > 0) {
        x.beginPath();
        for (let v = 0; v < 5; v++) { const vx = rx + RW * (0.2 + v * 0.15); x.moveTo(vx, ry + S(7)); x.lineTo(vx, ry + S(W.head - 7)); }
        for (let u = 0; u < unitsShown; u++) { const uy = ry + S(W.head + u * uh); x.moveTo(rx + S(6), uy); x.lineTo(rx + RW - S(6), uy); }
        x.stroke();
        // each unit: a slot and a light
        for (let u = 0; u < unitsShown; u++) {
          const k = r * UNITS + u, [ux, uy, , UH] = unitRect(k), lx = ux + RW - S(22), ly = uy + UH / 2 - S(5);
          x.lineWidth = 2 * s; x.strokeStyle = inked ? C.ground : C.ink; x.strokeRect(ux + S(10), uy + UH / 2 - S(4), RW * 0.5, S(8));
          const i = used.get(k), lit = i !== undefined && tq >= EMIT[i];
          const blinking = lit && steps(tq, EMIT[i]) < BLINK + OUT;
          if (lit) { x.fillStyle = C.coral; x.fillRect(lx - (blinking ? S(3) : 0), ly - (blinking ? S(3) : 0), S(blinking ? 16 : 10), S(blinking ? 16 : 10)); }
          else { x.fillStyle = inked ? C.ground : C.ink; x.fillRect(lx + S(3), ly + S(3), S(4), S(4)); }
        }
      }
      x.strokeStyle = C.ink; x.lineWidth = lw;
      if (traceF < 1) { const [px, py] = rectPath(x, rx, ry, RW, RH, traceF); x.stroke(); cursor(x, px, py, s); }
      else x.strokeRect(rx, ry, RW, RH);
    }

    // The meter: frame traced, then a notch for every frame that has landed. A flat bolt on top says what it measures.
    const M = L.meter, mst = steps(tq, T.meter);
    // a notch is spent while the frame is being made (its light turns coral), before the card even leaves
    let landed = 0; for (let i = 0; i < N; i++) if (tq >= EMIT[i]) landed = i + 1;
    if (mst >= 0) {
      const mx = S(M.x), my = S(M.y), MW = S(M.w), MH = S(M.h), nh = MH / N;
      const fh = nh * landed; x.fillStyle = C.coral; x.fillRect(mx, my + MH - fh, MW, fh);
      // the newest notch kicks out to the side for two steps, so each frame's cost is seen arriving
      if (landed > 0 && steps(tq, EMIT[landed - 1]) < 2) { x.fillRect(mx - S(10), my + MH - fh, MW + S(20), nh); }
      x.strokeStyle = C.ground; x.lineWidth = 1.5 * s; x.beginPath();
      for (let n = 1; n < landed; n++) { const ny = Math.round(my + MH - n * nh) + 0.5; x.moveTo(mx + S(4), ny); x.lineTo(mx + MW - S(4), ny); }
      x.stroke();
      // ticks on the outside, every sixth notch
      x.strokeStyle = C.ink; x.lineWidth = 2 * s; x.beginPath();
      for (let n = 0; n <= N; n += 6) { const ny = Math.round(my + MH - n * nh); x.moveTo(mx + MW, ny); x.lineTo(mx + MW + S(10), ny); }
      if (mst >= 6) x.stroke();
      x.strokeStyle = C.ink; x.lineWidth = lw; const f = clamp((mst + 1) / 6);
      if (f < 1) { const [px, py] = rectPath(x, mx, my, MW, MH, f); x.stroke(); cursor(x, px, py, s); } else x.strokeRect(mx, my, MW, MH);
      // the bolt
      if (mst >= 4) {
        const bx = mx + MW / 2, by = my - S(52), B = [[6, 0], [-12, 26], [0, 26], [-6, 46], [14, 16], [2, 16], [10, 0]];
        const n = clamp(mst - 3, 0, B.length);
        x.beginPath(); B.slice(0, n).forEach(([px, py], j) => (j ? x.lineTo : x.moveTo).call(x, bx + S(px), by + S(py)));
        if (n === B.length) { x.closePath(); x.fillStyle = C.coral; x.fill(); }
        x.strokeStyle = C.ink; x.lineWidth = lw; x.lineJoin = 'round'; x.stroke(); x.lineJoin = 'miter';
      }
    }

    // The frames: each leaves its unit, flies in steps to its place in the rows below, and lands.
    for (let i = 0; i < N; i++) {
      const st = steps(tq, EMIT[i]); if (st < BLINK) continue;
      const [ux, uy, , UH] = unitRect(ORDER[i]), [cx, cy, cW, cH] = cardRect(i);
      const sx = ux + S(10), sy = uy + UH / 2 - cH / 2; // the card starts on its unit's slot
      let X, Y;
      if (st < BLINK + OUT) { const k = (st - BLINK + 1) / OUT; X = sx - k * S(4); Y = sy - k * S(6); } // pulled out of the slot
      else if (st < LANDS) { const k = ease((st - BLINK - OUT + 1) / FLY); X = lerp(sx - S(4), cx, k); Y = lerp(sy - S(6), cy, k) - Math.sin(Math.PI * k) * S(40); }
      else { X = cx; Y = cy; }
      x.fillStyle = C.ground; x.fillRect(X, Y, cW, cH);
      x.strokeStyle = C.coral; x.lineWidth = lw; x.strokeRect(X, Y, cW, cH);
      // a tiny picture on each frame: a coral hill and sun, finished on arrival (generated pictures come finished)
      x.fillStyle = C.coral; x.beginPath(); x.moveTo(X + cW * 0.12, Y + cH * 0.8); x.lineTo(X + cW * 0.42, Y + cH * 0.38); x.lineTo(X + cW * 0.62, Y + cH * 0.62); x.lineTo(X + cW * 0.74, Y + cH * 0.5); x.lineTo(X + cW * 0.88, Y + cH * 0.8); x.closePath(); x.fill();
      x.fillRect(X + cW * 0.66, Y + cH * 0.2, cH * 0.2, cH * 0.2);
    }

    // The tablet from beat 2: shrinks smoothly to a corner, then waits, quiet. Its picture was drawn, so it keeps it.
    {
      const k = ease(clamp((t - T.shrink[0]) / (T.shrink[1] - T.shrink[0]))), A = L.tab0, B = L.tab1;
      const tx = S(lerp(A.x, B.x, k)), ty = S(lerp(A.y, B.y, k)), tw = S(lerp(A.w, B.w, k)), th = S(lerp(A.h, B.h, k)), tr = S(lerp(A.r, B.r, k)), m = tw / 600;
      x.fillStyle = C.ground; x.beginPath(); x.roundRect(tx, ty, tw, th, tr); x.fill();
      x.strokeStyle = C.ink; x.lineWidth = lw; x.stroke();
      const sx0 = tx + S(16) + 20 * m, sy0 = ty + S(16) + 20 * m, sw = tw - 2 * (S(16) + 20 * m), sh = th - 2 * (S(16) + 20 * m);
      x.lineWidth = 2 * s; x.strokeRect(sx0, sy0, sw, sh);
      x.fillStyle = C.ink; x.beginPath(); x.arc(tx + tw / 2, ty + (S(16) + 20 * m) / 2, Math.max(S(2.5), 5 * m), 0, TAU); x.fill();
      // its picture: a mountain and three warm lights (amber fill only, ink outline)
      x.beginPath(); x.moveTo(sx0 + sw * 0.08, sy0 + sh * 0.9); x.lineTo(sx0 + sw * 0.38, sy0 + sh * 0.42); x.lineTo(sx0 + sw * 0.56, sy0 + sh * 0.66); x.lineTo(sx0 + sw * 0.7, sy0 + sh * 0.5); x.lineTo(sx0 + sw * 0.92, sy0 + sh * 0.9);
      x.strokeStyle = C.ink; x.lineWidth = 2 * s; x.stroke();
      for (const [px, py] of [[0.22, 0.28], [0.5, 0.2], [0.8, 0.3]]) { x.beginPath(); x.arc(sx0 + sw * px, sy0 + sh * py, Math.max(S(5), sh * 0.07), 0, TAU); x.fillStyle = C.amber; x.fill(); x.lineWidth = 2 * s; x.stroke(); }
    }

    // The words. Line 1 word by word as the wall starts working; line 2 later, "right" on an amber marker.
    x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    const word = (str, t0, l, weight) => {
      const words = str.split(' '), n = clamp(Math.floor(steps(tq, t0) / 2) + 1, 0, words.length); if (tq < t0) return null;
      x.font = font(S(l.size), weight); let px = S(l.size); const full = x.measureText(str).width; if (full > S(l.max)) { px = S(l.size) * S(l.max) / full; x.font = font(px, weight); }
      return { words, n, px };
    };
    const a1 = word('AI video burns energy.', T.line1, L.l1, 700);
    if (a1) { x.fillStyle = C.ink; x.fillText(a1.words.slice(0, a1.n).join(' '), S(L.l1.x), S(L.l1.y)); }
    const a2 = word("You're right to ask.", T.line2, L.l2, 800);
    if (a2) {
      const pre = "You're ", wPre = x.measureText(pre).width, wRight = x.measureText('right').width;
      const mk = steps(tq, T.marker);
      if (mk >= 0) { const f = clamp((mk + 1) / 3), pad = a2.px * 0.12; x.fillStyle = C.amber; x.fillRect(S(L.l2.x) + wPre - pad, S(L.l2.y) - a2.px * 0.8, (wRight + 2 * pad) * f, a2.px * 1.02); }
      x.fillStyle = C.ink; x.fillText(a2.words.slice(0, a2.n).join(' '), S(L.l2.x), S(L.l2.y));
    }
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; tex.dispose(); tex = new THREE.CanvasTexture(cv); setTex(); }
    renderer.setSize(w, h, false); draw(t, w, h); tex.needsUpdate = true; renderer.render(scene, cam);
  }
  return { render, dispose() { tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); } };
}
