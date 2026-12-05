// SGit film 1, beats 0 and 1: the cover, then the cold open. Frame 0 is the cover that passed the audience panel
// (sgit/film-01/cover-mock), redrawn in WebGL at its positions and sizes: the headline with "cannot" on an amber marker,
// the note "plan.md" on your machine, the edge and the lock, and the same file as the server holds it, a sealed block
// of static. Held still to 0.6 s. Then a small amber light touches the note; "commit" ticks and a copy of the note lifts
// off; the server's block steps back as the older version; "push" ticks and the copy slides across. It is sealed exactly
// where it crosses the edge: the part still on your side reads, the part past the line is already static, and the lock
// flashes amber for 0.3 s as the middle of the card passes it. The copy lands as the new block; its static shimmers
// gently. The note on the left still reads; the block never does.
// A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0. By a scene-smith of c.productions-sgit.
import { makeKit, C, clamp, sstep, s5, lerp, seg, backOut } from './kit.js';

export const meta = {
  id: 'sgit-cover',
  title: 'SGit film 1: cover and cold open',
  beat: 'Beats 0 and 1: the cover held still, then a commit and a push; the copy of the note is sealed as it crosses the edge and lands on the server as static.',
  seconds: 7,
  sources: [
    { title: 'S2: sgit.ai, llms.txt', url: 'https://sgit.ai/llms.txt' },
    { title: 'S3: sgit.ai, What is SGit', url: 'https://sgit.ai/docs/what-is-sgit.md' },
  ],
};

const T = { hold: 0.6, lightIn: [0.7, 1.35], touch: 1.42, commit: [1.65, 2.25], recede: [2.15, 2.8], pushWord: [2.55, 3.0], travel: [2.9, 4.45], flash: 0.3 };

// Layouts in px, from cover-mock.src.txt
const LAY = {
  land: { W: 1280, H: 720, axis: 'x',
    head: { px: 56, l1: 111, l2: 173 }, labels: { px: 21, a: ['YOUR MACHINE', 352, 246], b: ['THE SERVER SEES', 688, 246] },
    note: [352, 272, 236, 270], noteText: { title: 'plan.md', titlePx: 30, body: 'Launch on Friday.', bodyPx: 33, bodyWeight: 700, lineH: 44, padX: 18, padY: 22, gap: 10 },
    block: [692, 272, 236, 270], stat: { pitch: 29, hMin: 17, hMax: 21 }, edge: [640, 400, 320], lock: [640, 407, 72],
    verbs: { y: 563, x: 352, px: 26 }, light: [[268, 440], [346, 496]], stack: [12, -12], lift: [10, -10] },
  port: { W: 720, H: 1280, axis: 'y',
    head: { px: 62, l1: 315, l2: 385 }, labels: { px: 26, a: ['ON YOUR MACHINE', 90, 472], b: ['WHAT THE SERVER SEES', 90, 767] },
    note: [90, 494, 540, 150], noteText: { title: 'plan.md', titlePx: 30, body: 'Launch on Friday.', bodyPx: 38, bodyWeight: 400, lineH: 46, padX: 26, padY: 20, gap: 8 },
    block: [90, 789, 540, 200], stat: { pitch: 27, hMin: 15, hMax: 19 }, edge: [360, 694, 640], lock: [360, 694, 96],
    verbs: { y: 669, x: 90, px: 26, split: 432 }, light: [[36, 610], [82, 586]], stack: [12, -12], lift: [10, 10] },
};

export async function create({ canvas, THREE, reduced }) {
  const K = makeKit(THREE, canvas);
  const sets = {};
  for (const key of ['land', 'port']) {
    const L = LAY[key], hpx = L.head.px, o = {};
    // the headline: line one, and line two with "cannot" on the amber marker (navy text on amber)
    o.h1 = K.text([['Git, but the server', C.ink]], hpx, 700);
    const f = `700 ${hpx}px ${'"DejaVu Sans", Inter, system-ui, sans-serif'}`, g0 = document.createElement('canvas').getContext('2d'); g0.font = f;
    const wc = g0.measureText('cannot').width, wr = g0.measureText(' read it.').width, mh = Math.round(hpx * 1.14), w2 = Math.ceil(wc + 20 + wr + 8), h2 = mh + 8;
    o.h2 = K.quad(K.tex(w2, h2, (g) => { g.fillStyle = C.amber; g.beginPath(); g.roundRect(4, 4, wc + 20, mh, 6); g.fill(); g.font = f; g.textBaseline = 'middle';
      g.fillStyle = C.run; g.fillText('cannot', 14, h2 / 2 + hpx * 0.04); g.fillStyle = C.ink; g.fillText(' read it.', 14 + wc + 10, h2 / 2 + hpx * 0.04); }), 9); o.h2.w = w2; o.h2.h = h2;
    o.la = K.text([[L.labels.a[0], C.amber]], L.labels.px, 700, { spacing: L.labels.px * 0.04 });
    o.lb = K.text([[L.labels.b[0], C.teal]], L.labels.px, 700, { spacing: key === 'land' ? 0 : L.labels.px * 0.04 });
    const [, , nw, nh] = L.note, [, , bw, bh] = L.block;
    o.nt = K.noteText(nw, nh, L.noteText);
    o.stOld = K.staticTex(bw - 32, bh - 32, key === 'land' ? 5122026 : 5122027, { ...L.stat, seam: bh / 3 - 16 });
    o.stNew = K.staticTex(bw - 32, bh - 32, key === 'land' ? 7122026 : 7122027, { ...L.stat, seam: bh / 3 - 16 });
    o.old = K.card(3); o.old.u.uMode.value = 1; o.old.u.uStatic.value = o.stOld;
    o.note = K.card(4); o.note.u.uMode.value = 0; o.note.u.uText.value = o.nt.map; o.note.u.uTextSize.value.set(nw, nh);
    o.copy = K.card(5); o.copy.u.uMode.value = L.axis === 'x' ? 2 : 3; o.copy.u.uText.value = o.nt.map; o.copy.u.uTextSize.value.set(nw, nh); o.copy.u.uStatic.value = o.stNew;
    o.edge = K.edge(6); o.lockGlow = K.light(C.amber, 7); o.lock = K.lock(8);
    o.light = K.light(C.amber, 7); o.ripple = K.light(C.amber, 7); o.ripple.u.uKind.value = 1;
    o.commit = K.text([['commit', C.ink]], L.verbs.px, 700); o.push = K.text([['push', C.ink]], L.verbs.px, 700);
    const tick = (px) => K.quad(K.tex(px * 1.2, px * 1.2, (g, w, h) => { g.strokeStyle = C.amber; g.lineWidth = px * 0.14; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(w * 0.16, h * 0.52); g.lineTo(w * 0.4, h * 0.76); g.lineTo(w * 0.86, h * 0.24); g.stroke(); }), 9);
    o.tc = tick(L.verbs.px); o.tp = tick(L.verbs.px);
    // where the copy travels, and when its middle crosses the edge (the moment the lock acts)
    const from = [L.note[0] + L.lift[0], L.note[1] + L.lift[1], nw, nh], to = L.block, ax = L.axis === 'x' ? 0 : 1, len = ax ? 3 : 2, e = ax ? L.edge[1] : L.edge[0];
    o.from = from; o.to = to;
    let a = 0, b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2, k = s5(m), c = lerp(from[ax], to[ax], k) + lerp(from[len], to[len], k) / 2; if (c < e) a = m; else b = m; }
    o.cross = lerp(T.travel[0], T.travel[1], (a + b) / 2);
    sets[key] = o;
  }
  const all = (o, v) => { for (const k of Object.keys(o)) { const x = o[k]; if (x && x.m) x.m.visible = v; } };

  function render(time, w, h) {
    K.frame(w, h);
    const t = reduced ? 6.5 : clamp(time, 0, meta.seconds), key = h > w ? 'port' : 'land', L = LAY[key], o = sets[key];
    all(sets.land, key === 'land'); all(sets.port, key === 'port');
    // the layouts are drawn at 1280x720 and 720x1280; other sizes stretch to fit
    K.camera.left = 0; K.camera.right = L.W; K.camera.top = 0; K.camera.bottom = -L.H; K.camera.updateProjectionMatrix(); K.bgU.uRes.value.set(w, h);

    // headline and labels: still throughout
    K.place(o.h1.m, L.W / 2, L.head.l1, o.h1.w, o.h1.h); K.place(o.h2.m, L.W / 2, L.head.l2, o.h2.w, o.h2.h);
    K.place(o.la.m, L.labels.a[1] - 4 + o.la.w / 2, L.labels.a[2], o.la.w, o.la.h); K.place(o.lb.m, L.labels.b[1] - 4 + o.lb.w / 2, L.labels.b[2], o.lb.w, o.lb.h);

    // the edge and the lock; the lock is amber for 0.3 s as the copy's middle passes it, and settles a few px, a click
    o.edge.set(L.edge[0], L.edge[1], L.edge[2], L.axis === 'x' ? 0 : Math.PI / 2);
    const f0 = o.cross - T.flash / 2, fl = clamp(Math.min((t - f0) / 0.04, (f0 + T.flash - t) / 0.04)), click = 3 * Math.sin(seg(t, f0, f0 + T.flash) * Math.PI);
    o.lock.tint([lerp(0.957, 1.0, fl), lerp(0.945, 0.784, fl), lerp(0.91, 0.341, fl)]);
    K.place(o.lock.m, L.lock[0], L.lock[1] + click, L.lock[2], L.lock[2]);
    o.lockGlow.u.uR.value = L.lock[2] * 0.42; o.lockGlow.u.uHalo.value = 0.9; o.lockGlow.u.uI.value = 0.55 * fl; o.lockGlow.at(L.lock[0], L.lock[1]); o.lockGlow.m.visible = fl > 0.001;

    // the note on your machine: always readable; it glows a little brighter when touched and at the commit
    const touchP = Math.exp(-Math.pow((t - T.touch) / 0.22, 2)), commitP = Math.exp(-Math.pow((t - T.commit[0] - 0.1) / 0.25, 2));
    o.note.set(...L.note); o.note.u.uGlow.value = 1 + 1.1 * touchP + 0.7 * commitP;

    // the server's earlier block: whole at frame 0; it steps back to make room for the new version
    const rk = s5(seg(t, ...T.recede)), shim = sstep(seg(t, 0.9, 2.2)) * 0.7;
    o.old.set(L.block[0] + L.stack[0] * rk, L.block[1] + L.stack[1] * rk, L.block[2], L.block[3]);
    o.old.u.uOp.value = lerp(1, 0.42, rk); o.old.u.uT.value = t; o.old.u.uShim.value = shim * (1 - rk);

    // the copy: lifts off at the commit, crosses at the push, is sealed where it crosses, lands as the new block
    const lift = s5(seg(t, T.commit[0], T.commit[0] + 0.35)), tk = s5(seg(t, ...T.travel)), land = seg(t, T.travel[1] - 0.05, T.travel[1] + 0.5);
    if (t < T.commit[0]) o.copy.m.visible = false;
    else { const fr = o.from, to = o.to, n = L.note, base = [lerp(n[0], fr[0], lift), lerp(n[1], fr[1], lift)];
      const x = lerp(base[0], to[0], tk), y = lerp(base[1], to[1], tk), cw = lerp(fr[2], to[2], tk), ch = lerp(fr[3], to[3], tk);
      o.copy.set(x, y, cw, ch); o.copy.u.uEdge.value = L.axis === 'x' ? L.edge[0] : L.edge[1];
      const crossing = clamp(Math.min(seg(t, T.travel[0] + 0.15, T.travel[0] + 0.35), 1 - seg(t, T.travel[1] - 0.35, T.travel[1] - 0.1)));
      o.copy.u.uGlint.value = 0.85 * crossing; o.copy.u.uGlow.value = 0.6 * lift; o.copy.u.uOp.value = sstep(seg(t, T.commit[0], T.commit[0] + 0.2));
      o.copy.u.uBoost.value = 0.9 * Math.sin(clamp(land) * Math.PI); o.copy.u.uT.value = t; o.copy.u.uShim.value = 0.7 * sstep(seg(t, T.travel[1], T.travel[1] + 0.8)); }

    // the light (your side acting): comes in, touches the note, nudges at the commit and the push, then rests
    const li = s5(seg(t, ...T.lightIn)), [a0, a1] = L.light, nudge = 4 * Math.exp(-Math.pow((t - T.commit[0]) / 0.15, 2)) + 5 * Math.exp(-Math.pow((t - T.travel[0]) / 0.15, 2));
    const lx = lerp(a0[0], a1[0], li) + (L.axis === 'x' ? nudge : 0), ly = lerp(a0[1], a1[1], li);
    o.light.m.visible = t >= T.lightIn[0]; o.light.u.uR.value = 7; o.light.u.uHalo.value = 0.8;
    o.light.u.uI.value = sstep(seg(t, T.lightIn[0], T.lightIn[0] + 0.3)) * (1 + 0.6 * touchP + 0.4 * Math.exp(-Math.pow((t - T.travel[0]) / 0.2, 2)) + (t > 4.6 ? 0.06 * Math.sin((t - 4.6) * 2.4) : 0));
    o.light.at(lx + (L.axis === 'y' ? nudge : 0), ly);
    const rp = seg(t, T.touch - 0.05, T.touch + 0.6); o.ripple.m.visible = rp > 0 && rp < 1;
    o.ripple.u.uR.value = 8 + 34 * s5(rp); o.ripple.u.uW.value = 1.5; o.ripple.u.uHalo.value = 0.25; o.ripple.u.uI.value = 0.9 * (1 - rp); o.ripple.at(a1[0] + 4, a1[1]);

    // the two words, each with an amber tick drawn after it
    const V = L.verbs, cop = sstep(seg(t, T.commit[0], T.commit[0] + 0.25)), pop = sstep(seg(t, ...T.pushWord));
    const ts = V.px * 1.2, rowW = o.commit.w + ts + V.px * 0.9 + o.push.w + ts;
    let vx = V.x - 4; void rowW; K.place(o.commit.m, vx + o.commit.w / 2, V.y, o.commit.w, o.commit.h); o.commit.u.uOp.value = cop; vx += o.commit.w;
    K.place(o.tc.m, vx + ts / 2, V.y, ts, ts); o.tc.u.uReveal.value = seg(t, T.commit[0] + 0.2, T.commit[0] + 0.5); vx = V.split ? V.split - 4 : vx + ts + V.px * 0.9;
    K.place(o.push.m, vx + o.push.w / 2, V.y, o.push.w, o.push.h); o.push.u.uOp.value = pop; vx += o.push.w;
    K.place(o.tp.m, vx + ts / 2, V.y, ts, ts); o.tp.u.uReveal.value = seg(t, T.travel[1] - 0.1, T.travel[1] + 0.2);
    K.draw();
  }
  return { render, dispose: () => K.dispose() };
}
