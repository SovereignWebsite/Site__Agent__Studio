// Beat 8 of not-an-ai-video, "People". 0 to 3 s: the small cell that made this film draws itself: one larger amber disc
// (the owner, who decides) at the centre, six filled ink dots (the agents) round it, spokes and a ring of thin ink lines.
// 3 to 6.5 s: three open amber rings (people: a different shape, so "human" reads without a figure) drift in from the
// edge of the frame and take seats in the ring, which widens to make room; each gets one word ("ideas", "judgement",
// "review"). 6.5 to 8 s: one more seat opens and stays empty and unlabelled (a dashed ring: not an offer of work), and
// "Next: people on the team" is written in. No faces, figures, names or initials. render(t) is a pure function of t;
// the picture is drawn flat on a 2D canvas and shown through WebGL. A lab scene component (see ../harness.js).
// Apache-2.0. By c.productions-notai.
import { C, FONT } from '../notai-style/tokens.js';

export const meta = {
  id: 'notai-people',
  title: 'People',
  beat: 'Beat 8: the small cell that made this film (one owner, six agents) draws itself; three people join it as open rings, with the words ideas, judgement and review; one more seat opens and stays empty. Next: people on the team.',
  seconds: 8,
  sources: [
    { title: 'Dinis Cruz, 29 November 2026, quoted in the brief: "we\'re not taking jobs from humans. In fact, we are creating opportunities for humans" (said as an intention)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/not-an-ai-video/brief.md' },
  ],
};

const FPS = 12, q = (x) => Math.floor(x * FPS + 1e-6) / FPS, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (u) => u * u * (3 - 2 * u), easeOut = (u) => 1 - (1 - u) * (1 - u) * (1 - u);
const steps = (t, t0) => Math.floor((t - t0) * FPS + 1e-6); // whole 1/12 s steps since t0 (negative before)

// The ring, clockwise from the top: P = a person (with its word), A = an agent, E = the seat left empty.
const SEATS = [
  { k: 'P', word: 'ideas', i: 0 }, { k: 'A', i: 0 }, { k: 'A', i: 1 }, { k: 'A', i: 2 },
  { k: 'P', word: 'judgement', i: 1 }, { k: 'A', i: 3 }, { k: 'P', word: 'review', i: 2 },
  { k: 'A', i: 4 }, { k: 'E' }, { k: 'A', i: 5 },
];
const NS = SEATS.length;
// The timeline (seconds).
const OWNER_AT = 0.0, AGENT_AT = (i) => 0.62 + i * 0.17, CHORD_AT = 1.75, CHORD_STEP = 2 / FPS;
const P_OPEN = [3.0, 3.9, 4.8], DRIFT = 0.9, E_OPEN = 6.5, E_DRAW = 6.95, LINE_AT = 6.6;
const P_SEAT = P_OPEN.map((a) => a + DRIFT);

// Everything that matters sits above y 830 in portrait and y 520 in landscape: the player's captions sit below.
function layout(w, h) {
  if (h >= w) { const s = w / 720; return { P: true, s, cx: 360 * s, cy: 411 * s, R0: 145 * s, dR: 17 * s, text: { x: 360 * s, y: 724 * s, align: 'center', size: 58 * s, lh: 72 * s, max: 640 * s } }; }
  const s = h / 720; return { P: false, s, cx: 384 * s, cy: 300 * s, R0: 120 * s, dR: 14 * s, text: { x: 724 * s, y: 296 * s, align: 'left', size: 58 * s, lh: 72 * s, max: 1232 * s - 724 * s } };
}

// Where every seat is at time t: weights open room in the ring, the radius grows with the room.
function seats(t, L) {
  const wt = SEATS.map((st) => st.k === 'A' ? 1 : st.k === 'P' ? ease(clamp((t - P_OPEN[st.i]) / 0.8)) : ease(clamp((t - E_OPEN) / 0.6)));
  const W = wt.reduce((a, b) => a + b, 0), R = L.R0 + L.dR * (W - 6), off = -Math.PI * wt[0] / W;
  let cum = 0;
  return SEATS.map((st, j) => {
    const a = off + 2 * Math.PI * (cum + wt[j] / 2) / W; cum += wt[j];
    return { ...st, j, a, w: wt[j], x: L.cx + R * Math.sin(a), y: L.cy - R * Math.cos(a) };
  });
}
function finalSeat(j, L) { const s = seats(99, L)[j]; return s; }

function font(px, weight = 700) { return `${weight} ${Math.round(px)}px ${FONT}`; }
function cursor(x, X, Y, s) { // a small ink pointer at the tip of the stroke
  x.save(); x.translate(X, Y); x.fillStyle = C.ink; x.strokeStyle = C.ground; x.lineWidth = 1.5 * s; x.beginPath();
  x.moveTo(0, 0); x.lineTo(0, 17 * s); x.lineTo(4.5 * s, 12.5 * s); x.lineTo(8 * s, 19 * s); x.lineTo(10.5 * s, 18 * s); x.lineTo(7.5 * s, 11.5 * s); x.lineTo(13 * s, 11.5 * s); x.closePath(); x.stroke(); x.fill(); x.restore();
}
function line(x, a, b, f) { const px = a[0] + (b[0] - a[0]) * f, py = a[1] + (b[1] - a[1]) * f; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(px, py); x.stroke(); return [px, py]; }
function edge(p, q2, r) { const dx = q2[0] - p[0], dy = q2[1] - p[1], d = Math.hypot(dx, dy) || 1; return [p[0] + dx / d * r, p[1] + dy / d * r]; } // a point r along p to q

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cv = document.createElement('canvas'), x = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), geo = new THREE.PlaneGeometry(2, 2), mat = new THREE.MeshBasicMaterial({ map: tex });
  scene.add(new THREE.Mesh(geo, mat));

  function draw(t, w, h) {
    const L = layout(w, h), s = L.s, tq = q(t), lw = 3 * s;
    const RO = 48 * s, RA = 18 * s, RP = 32 * s, RPi = 15 * s; // owner, agent, person ring (outer, inner)
    x.setTransform(1, 0, 0, 1, 0, 0); x.setLineDash([]); x.globalAlpha = 1; x.lineCap = 'butt'; x.lineJoin = 'miter';
    x.fillStyle = C.ground; x.fillRect(0, 0, w, h);
    // The faint construction grid under everything (decorative), 32 px squares on the 8 px grid.
    x.strokeStyle = C.grid; x.lineWidth = 1; x.globalAlpha = 0.45; x.beginPath();
    for (let gx = 0; gx <= w; gx += 32 * s) { x.moveTo(Math.round(gx) + 0.5, 0); x.lineTo(Math.round(gx) + 0.5, h); }
    for (let gy = 0; gy <= h; gy += 32 * s) { x.moveTo(0, Math.round(gy) + 0.5); x.lineTo(w, Math.round(gy) + 0.5); }
    x.stroke(); x.globalAlpha = 1;

    const S = seats(tq, L), O = [L.cx, L.cy];
    let tip = null; // where the drawing cursor is, if a stroke is being drawn
    const seated = (st) => st.k === 'A' ? tq >= AGENT_AT(st.i) + 3 / FPS : st.k === 'P' ? tq >= P_SEAT[st.i] : tq >= E_DRAW;
    const radius = (st) => st.k === 'A' ? RA : RP;

    // Spokes: the owner to every seat, thin ink (dashed to the empty seat).
    x.strokeStyle = C.ink; x.lineWidth = 1.5 * s;
    for (const st of S) {
      const t0 = st.k === 'A' ? AGENT_AT(st.i) : st.k === 'P' ? P_SEAT[st.i] : E_DRAW + 4 / FPS, n = steps(tq, t0); if (n < 0) continue;
      const f = Math.min(1, (n + 1) / 3), a = edge(O, [st.x, st.y], RO + 6 * s), b = edge([st.x, st.y], O, radius(st) + 6 * s);
      x.setLineDash(st.k === 'E' ? [6 * s, 6 * s] : []); const p = line(x, a, b, f); if (f < 1 && st.k !== 'A') tip = p;
    }
    x.setLineDash([]);

    // The ring: a thin ink line from each present seat to the next present one, clockwise.
    x.lineWidth = 2 * s;
    const ring = S.filter((st) => seated(st));
    if (tq >= CHORD_AT) for (let k = 0; k < ring.length; k++) {
      const A = ring[k], B = ring[(k + 1) % ring.length]; if (A === B) continue;
      let t0; // when this chord is drawn: the first six in turn, then each time a newcomer is seated
      if (A.k === 'A' && B.k === 'A') { const order = A.i; t0 = CHORD_AT + order * CHORD_STEP; }
      else { const st = A.k !== 'A' ? A : B; t0 = st.k === 'P' ? P_SEAT[st.i] + 1 / FPS : E_DRAW + 4 / FPS; }
      const n = steps(tq, t0); if (n < 0) continue;
      const f = Math.min(1, (n + 1) / 2), a = edge([A.x, A.y], [B.x, B.y], radius(A) + 6 * s), b = edge([B.x, B.y], [A.x, A.y], radius(B) + 6 * s);
      x.setLineDash(A.k === 'E' || B.k === 'E' ? [6 * s, 6 * s] : []); const p = line(x, a, b, f); if (f < 1) tip = p;
    }
    x.setLineDash([]);

    // The owner: an amber disc with an ink outline, traced then filled.
    { const n = steps(tq, OWNER_AT), f = Math.min(1, (n + 1) / 6);
      if (n >= 6) { x.fillStyle = C.amber; x.beginPath(); x.arc(L.cx, L.cy, RO * (n >= 7 ? 1 : 0.55), 0, Math.PI * 2); x.fill(); }
      x.strokeStyle = C.ink; x.lineWidth = lw; x.beginPath(); x.arc(L.cx, L.cy, RO, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); x.stroke();
      if (f < 1) tip = [L.cx + RO * Math.cos(-Math.PI / 2 + Math.PI * 2 * f), L.cy + RO * Math.sin(-Math.PI / 2 + Math.PI * 2 * f)]; }

    // The agents: filled ink dots, each popping in two steps after its spoke.
    for (const st of S) if (st.k === 'A') {
      const n = steps(tq, AGENT_AT(st.i) + 2 / FPS); if (n < 0) continue;
      x.fillStyle = C.ink; x.beginPath(); x.arc(st.x, st.y, RA * (n === 0 ? 0.55 : 1), 0, Math.PI * 2); x.fill();
    }

    // The people: open amber rings with ink outlines, drifting in from outside the frame to their seats.
    x.font = font(34 * s, 700); x.textBaseline = 'middle';
    for (const st of S) if (st.k === 'P') {
      const n = steps(tq, P_OPEN[st.i]); if (n < 0) continue;
      const F = finalSeat(st.j, L), dx = F.x - L.cx, dy = F.y - L.cy, d = Math.hypot(dx, dy), far = 0.75 * Math.max(w, h);
      const start = [F.x + dx / d * far, F.y + dy / d * far], u = easeOut(clamp((tq - P_OPEN[st.i]) / DRIFT));
      const px = start[0] + (st.x - start[0]) * u, py = start[1] + (st.y - start[1]) * u;
      x.fillStyle = C.amber; x.beginPath(); x.arc(px, py, RP, 0, Math.PI * 2); x.arc(px, py, RPi, 0, Math.PI * 2, true); x.fill();
      x.strokeStyle = C.ink; x.lineWidth = lw; x.beginPath(); x.arc(px, py, RP, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.arc(px, py, RPi, 0, Math.PI * 2); x.stroke();
      // Its one word, typed a letter a step once it is seated, set outside the ring.
      const k = steps(tq, P_SEAT[st.i] + 1 / FPS); if (k < 0) continue;
      const word = st.word.slice(0, k + 1), ca = Math.cos(st.a), gap = RP + 14 * s;
      x.fillStyle = C.ink;
      const ty = py + (ca > -0.2 ? -1 : 1) * (gap + 8 * s); // above the ring, or below it on the lower half
      x.textAlign = 'center'; const tw = x.measureText(st.word).width; x.fillStyle = C.ground; x.fillRect(px - tw / 2 - 6 * s, ty - 22 * s, tw + 12 * s, 44 * s); // a paper chip: lines pass under the word
      x.fillStyle = C.ink; x.fillText(word, px, ty);
    }

    // The seat left open: a dashed ring, traced, never filled and never labelled.
    { const st = S.find((v) => v.k === 'E'), n = steps(tq, E_DRAW);
      if (n >= 0) { const f = Math.min(1, (n + 1) / 4), a0 = -Math.PI / 2;
        x.strokeStyle = C.ink; x.lineWidth = lw; x.setLineDash([7 * s, 6 * s]); x.beginPath(); x.arc(st.x, st.y, RP, a0, a0 + Math.PI * 2 * f); x.stroke(); x.setLineDash([]);
        if (f < 1) tip = [st.x + RP * Math.cos(a0 + Math.PI * 2 * f), st.y + RP * Math.sin(a0 + Math.PI * 2 * f)]; } }

    if (tip) cursor(x, tip[0], tip[1], s);

    // The words on screen: "Next:" then "people on the team", word by word, "people" on an amber marker.
    if (tq >= LINE_AT) {
      const T = L.text, n = steps(tq, LINE_AT); x.textBaseline = 'alphabetic'; x.textAlign = 'left'; x.fillStyle = C.ink;
      let size = T.size; x.font = font(size, 800); { const full = x.measureText('people on the team').width + 12 * s; if (full > T.max) { size *= T.max / full; x.font = font(size, 800); } }
      const l2 = ['people', 'on', 'the', 'team'], sp = x.measureText(' ').width, ws = l2.map((v) => x.measureText(v).width);
      const w2 = ws.reduce((a, b) => a + b, 0) + sp * 3 + 12 * s, w1 = x.measureText('Next:').width, X2 = T.align === 'center' ? T.x - w2 / 2 : T.x, X1 = T.align === 'center' ? T.x - w1 / 2 : T.x;
      x.fillText('Next:', X1, T.y);
      const mk = steps(tq, LINE_AT + 2 / FPS); // the marker wipes in over three steps, then the words come one a step
      if (mk >= 0) { const mw = (ws[0] + 24 * s) * Math.min(1, (mk + 1) / 3); x.fillStyle = C.amber; x.fillRect(X2 - 12 * s, T.y + T.lh - size * 0.86, mw, size * 1.1); }
      x.fillStyle = C.ink; let X = X2;
      for (let k = 0; k < 4; k++) { if (mk >= 3 + (k ? 1 : 0)) x.fillText(l2[k], X, T.y + T.lh); X += ws[k] + sp + (k === 0 ? 12 * s : 0); }
    }
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; tex.dispose(); }
    renderer.setSize(w, h, false); draw(t, w, h); tex.needsUpdate = true; renderer.render(scene, cam);
  }
  return { render, dispose() { tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); } };
}
