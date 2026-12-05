// SGit film 1, beat 7: the house end card (office/creative-director/end-card-template.md, scaled x0.667 to a 720 short
// side; brand navy). It opens with the two sides closing together: the readable note and the sealed block slide in and
// meet at the edge, fold into it, and the edge line itself turns and travels up to become the underline under the one
// line. From t = 3 the card is held completely still. On it, in order: the one line ("cannot" in amber, as on the
// cover), its small second line (the platform address), the reserved studio slot left empty, the source line and
// "Voice made by AI". No "Approved by" line (not approved yet); no centred mark (the player draws it at the bottom right).
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0. By a scene-smith of c.productions-sgit.
import { makeKit, C, FONT, clamp, sstep, s5, lerp, seg } from '../sgit-cover/kit.js';

export const meta = {
  id: 'sgit-endcard',
  title: 'SGit film 1: end card',
  beat: 'Beat 7: the note and the block meet at the edge and fold away; the edge becomes the underline of the one line; the house end card, held still from 3 s.',
  seconds: 6,
  sources: [
    { title: 'SGit platform', url: 'https://sgit.platform.sovereignweb.site/' },
    { title: 'The end-card template (design.c, adopted by the creative director)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/office/creative-director/end-card-template.md' },
  ],
};

const WHITE = '#ffffff', SOFT = 'rgba(255,255,255,0.75)';
// c.sgit's preferred one line if it fits in two lines at 43 px inside the vertical's 640 px; else the treatment's
const LONG = [[['SGit: git where the store', WHITE]], [['cannot', C.amber], [' read what it holds', WHITE]]];
const SHORT = [[['SGit: git where', WHITE]], [['the store ', WHITE], ['cannot', C.amber], [' read', WHITE]]];
const ADDRESS = 'sgit.platform.sovereignweb.site', SOURCE = 'Sources: sgit.ai, PyPI; the series map', AI = 'Voice made by AI';
const BIG = 43, SMALL = 24, ADDR = 26;

const LAY = {
  land: { W: 1280, H: 720, Y0: 112, axis: 'x', edge0: [640, 330, 260], note: [[410, 245, 150, 170], [486, 245, 150, 170]], block: [[720, 245, 150, 170], [644, 245, 150, 170]],
    nt: { title: 'plan.md', titlePx: 22, body: 'Launch on Friday.', bodyPx: 24, bodyWeight: 700, lineH: 32, padX: 14, padY: 16, gap: 6 } },
  port: { W: 720, H: 1280, Y0: 347, axis: 'y', edge0: [360, 694, 560], note: [[160, 544, 400, 110], [160, 580, 400, 110]], block: [[160, 734, 400, 130], [160, 698, 400, 130]],
    nt: { title: 'plan.md', titlePx: 24, body: 'Launch on Friday.', bodyPx: 28, bodyWeight: 400, lineH: 36, padX: 20, padY: 16, gap: 6 } },
};
const T = { meet: [0, 1.0], fold: [1.0, 1.7], turn: [1.35, 2.25], line: [1.55, 2.2], addr: [2.2, 2.7], src: [2.4, 2.9], ai: [2.5, 3.0] };

export async function create({ canvas, THREE, reduced }) {
  const K = makeKit(THREE, canvas); K.bgU.uLift.value = 0; // flat brand navy
  const g0 = document.createElement('canvas').getContext('2d'); g0.font = `700 ${BIG}px ${FONT}`;
  const fits = LONG.every((ln) => g0.measureText(ln.map(([s]) => s).join('')).width <= 640), ONE = fits ? LONG : SHORT;
  const sets = {};
  for (const key of ['land', 'port']) {
    const L = LAY[key], o = {};
    o.l1 = K.text(ONE[0], BIG, 700); o.l2 = K.text(ONE[1], BIG, 700);
    o.addr = K.text([[ADDRESS, 'rgba(255,255,255,0.88)']], ADDR, 400); o.src = K.text([[SOURCE, SOFT]], SMALL, 400); o.ai = K.text([[AI, SOFT]], SMALL, 400);
    const [nw, nh] = [L.note[0][2], L.note[0][3]], [bw, bh] = [L.block[0][2], L.block[0][3]], nt = K.noteText(nw, nh, L.nt);
    o.note = K.card(4); o.note.u.uMode.value = 0; o.note.u.uText.value = nt.map; o.note.u.uTextSize.value.set(nw, nh); o.note.u.uR.value = 10;
    o.block = K.card(4); o.block.u.uMode.value = 1; o.block.u.uPad.value = 12; o.block.u.uR.value = 10;
    o.block.u.uStatic.value = K.staticTex(bw - 24, bh - 24, key === 'land' ? 9122026 : 9122027, key === 'land' ? { pitch: 22, hMin: 12, hMax: 15, seam: bh / 3 - 12 } : { pitch: 20, hMin: 11, hMax: 14, seam: bh / 3 - 12 });
    o.edge = K.edge(6);
    o.underW = Math.max(220, Math.min(320, o.l2.w * 0.6));
    sets[key] = o;
  }
  const all = (o, v) => { for (const k of Object.keys(o)) { const x = o[k]; if (x && x.m) x.m.visible = v; } };

  function render(time, w, h) {
    K.frame(w, h);
    // everything settles by t = 3; from there the frame is identical
    const t = reduced ? 3 : clamp(time, 0, 3), key = h > w ? 'port' : 'land', L = LAY[key], o = sets[key];
    all(sets.land, key === 'land'); all(sets.port, key === 'port');
    K.camera.left = 0; K.camera.right = L.W; K.camera.top = 0; K.camera.bottom = -L.H; K.camera.updateProjectionMatrix();
    const Y0 = L.Y0, cx = L.W / 2, ux = L.axis === 'x';

    // the two sides meet at the edge, then fold into it (each anchored on the edge)
    const mk = s5(seg(t, ...T.meet)), fk = s5(seg(t, ...T.fold)), cardOp = 1 - sstep(seg(t, T.fold[0] + 0.45, T.fold[1]));
    const N = L.note[0].map((v, i) => lerp(v, L.note[1][i], mk)), B = L.block[0].map((v, i) => lerp(v, L.block[1][i], mk));
    if (ux) { const nw = N[2] * (1 - fk); o.note.set(N[0] + N[2] - nw, N[1], nw, N[3]); o.block.set(B[0], B[1], B[2] * (1 - fk), B[3]); }
    else { const nh = N[3] * (1 - fk); o.note.set(N[0], N[1] + N[3] - nh, N[2], nh); o.block.set(B[0], B[1], B[2], B[3] * (1 - fk)); }
    o.note.u.uOp.value = cardOp; o.block.u.uOp.value = cardOp; o.note.u.uGlow.value = 0.7; o.note.m.visible = o.block.m.visible = cardOp > 0.001;
    o.block.u.uBoost.value = 0.6 * Math.exp(-Math.pow((t - T.meet[1]) / 0.2, 2));

    // the edge turns (horizontal frame) and travels up to become the underline under the one line
    const tk = s5(seg(t, ...T.turn)), uy = Y0 + 112, E = L.edge0;
    o.edge.set(lerp(E[0], cx, tk), lerp(E[1], uy, tk), lerp(E[2], o.underW, tk), ux ? lerp(0, Math.PI / 2, tk) : Math.PI / 2);
    o.edge.u.uOp.value = 0.7 + 0.3 * Math.exp(-Math.pow((t - T.fold[1]) / 0.25, 2));

    // the stack
    const lk = sstep(seg(t, ...T.line)), rise = 10 * (1 - lk);
    K.place(o.l1.m, cx, Y0 + 26 + rise, o.l1.w, o.l1.h); K.place(o.l2.m, cx, Y0 + 78 + rise, o.l2.w, o.l2.h); o.l1.u.uOp.value = o.l2.u.uOp.value = lk;
    K.place(o.addr.m, cx, Y0 + 142, o.addr.w, o.addr.h); o.addr.u.uOp.value = sstep(seg(t, ...T.addr));
    // then 80 px gap, the 27 px studio slot left empty (no words), 43 px gap
    const ys = Y0 + 142 + 13 + 80 + 27 + 43 + 15;
    K.place(o.src.m, cx, ys, o.src.w, o.src.h); o.src.u.uOp.value = sstep(seg(t, ...T.src));
    K.place(o.ai.m, cx, ys + 15 + 11 + 15, o.ai.w, o.ai.h); o.ai.u.uOp.value = sstep(seg(t, ...T.ai));
    K.draw();
  }
  return { render, dispose: () => K.dispose() };
}
