// Presenters, round 2: Dinis's two picks, three variations each (30 Nov, 20:34, on the six-styles page: "I like David
// [Duarte] ... he's too close to that color, so you barely see his jacket ... and on the second one ... remove that ...
// circles around it ... feels like the guy's on scuba gear, translucent ... I will pick those two, a variation of those two").
// Row 1, Duarte: (1) light studio backdrop, (2) steel-blue backdrop, (3) the navy backdrop kept and a mid-grey suit.
// Row 2, Tejo, every one without the translucent glow shell (the outlines round his body and hands): (4) fine particles
// and the projector's light, (5) fine particles, no projector light or base ring, (6) no particles, the projector's light.
// The old line-up stays at ?scene=newsreel-presenters. 15 seconds, the same beats.
//
// SAY: the line in the new scope (Dinis, 30 Nov: "news in AI and Tech", not of all of Portugal), mouth cues only (no audio):
//   [1.00, 2.20]   "Good morning."
//   [2.45, 5.75]   "This is PrompTugal.news, with AI and tech news from Portugal:"
//   [5.95, 9.35]   "Portugal's bid for an EU AI gigafactory,"
//   [9.55, 11.90]  "and the weather from IPMA."
//
// Uses the PrompTugal.news presenters library 0.1.0 (../newsreel-desk/presenters-0.1.0, Apache-2.0), unchanged: each
// variant is its own copy of the character (its own id), changed only in this file. One Stage, six characters far apart,
// six scissored viewports. A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0.

import { Stage, Director, loadData } from '../newsreel-desk/presenters-0.1.0/presenters.js';
import * as T3 from '../newsreel-desk/presenters-0.1.0/vendor/three.module.min.js';
import { LAYER, loadInter, makeLayer } from '../newsreel-desk/scene.js';

export const meta = {
  id: 'newsreel-presenters-2',
  title: 'PrompTugal.news presenters, round 2: Duarte and Tejo, three ways each',
  beat: "The owner's two picks, three variations each: Duarte on backdrops his navy suit stands out from, and Tejo the hologram without the translucent shell, read the line in the new scope.",
  seconds: 15,
  sources: [
    { title: 'PrompTugal.news presenters library 0.1.0', url: 'https://bulletins.promptugal.news/lib/presenters/' },
  ],
};

const { NAVY, NAVY2, INK, AMBER, TEAL, SOFT } = LAYER;
const SECONDS = 15;
const FRAME_LABEL = 'Synthetic presenters, made by code, no real person · round 2';

// [start, end, shown text, spoken text (for the mouth cues only)]
const SAY = [
  [1.0, 2.2, 'Good morning.', 'Good morning.'],
  [2.45, 5.75, 'This is PrompTugal.news, with AI and tech news from Portugal:', 'This is PrompTugal dot news, with A I and tech news from Portugal.'],
  [5.95, 9.35, "Portugal's bid for an EU AI gigafactory,", "Portugal's bid for an E U A I gigafactory,"],
  [9.55, 11.9, 'and the weather from IPMA.', 'and the weather from I P M A.'],
];

// The six panels, in reading order. base: the library character; id: this variant's own copy; bg: the panel's backdrop;
// suit: Duarte's jacket colour, if changed; shell, motes, light: Tejo's glow shell, particles ('fine' or none), projector light.
const PANELS = [
  { base: 'anchor', id: 'anchor-light', name: 'Duarte', style: 'light studio', bg: '#c9ced6', deskEdge: true },
  { base: 'anchor', id: 'anchor-steel', name: 'Duarte', style: 'steel-blue backdrop', bg: '#4f7391' },
  { base: 'anchor', id: 'anchor-grey', name: 'Duarte', style: 'navy backdrop, grey suit', bg: '#16304a', suit: '#6b7383', trousers: '#5a6270' },
  { base: 'holo', id: 'holo-fine', name: 'Tejo', style: 'no shell, fine particles', bg: '#081226', shell: false, motes: 'fine', light: true },
  { base: 'holo', id: 'holo-plain', name: 'Tejo', style: 'no shell, no floor glow', bg: '#081226', shell: false, motes: 'fine', light: false },
  { base: 'holo', id: 'holo-clear', name: 'Tejo', style: 'no shell, no particles', bg: '#081226', shell: false, motes: false, light: true },
];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const prog = (t, a, b) => clamp((t - a) / (b - a));

// Approximate mouth cues (Rhubarb's shapes A to H and X) from the words: one onset and one vowel per syllable,
// stretched to fit the time the phrase has. The same rule as ../newsreel-desk/scene.js.
function mouthCues(text, seconds) {
  const out = []; let t = 0; const push = (v, d) => { out.push({ start: t, end: t + d, value: v }); t += d; };
  const vowel = (ch) => ({ a: 'D', e: 'C', i: 'B', o: 'E', u: 'F', y: 'C' }[ch] || 'C');
  const onset = (ch) => ('mbp'.includes(ch) ? 'A' : 'fv'.includes(ch) ? 'G' : ch === 'l' ? 'H' : ch === 'w' ? 'F' : 'B');
  for (const tok of text.toLowerCase().split(/(\s+|[,.:])/)) {
    if (!tok) continue;
    if (tok === ',' || tok === ':') { push('X', 0.22); continue; } if (tok === '.') { push('X', 0.3); continue; } if (/^\s+$/.test(tok)) { push('B', 0.03); continue; }
    const syl = tok.match(/[^aeiouy]*[aeiouy]+/g) || [tok];
    for (const s of syl) { const c = s.match(/^[^aeiouy]+/); if (c) push(onset(c[0][c[0].length - 1]), 0.06); push(vowel(s.replace(/^[^aeiouy]+/, '')[0]), 0.12); }
  }
  // a trailing pause is trimmed so the mouth closes at the phrase's end, not before
  while (out.length && out[out.length - 1].value === 'X') { t = out[out.length - 1].start; out.pop(); }
  const k = seconds / t; for (const c of out) { c.start *= k; c.end *= k; }
  out.push({ start: seconds, end: seconds + 5, value: 'X' }); return { mouthCues: out };
}
const TRACKS = {}; SAY.forEach(([a, b, , spoken], i) => { TRACKS['say' + i] = mouthCues(spoken, b - a); });

// How open the mouth is at t (0 to 1), from the same cues: drives the waveform panel.
const OPEN = { X: 0, A: 0.08, B: 0.4, C: 0.62, D: 1, E: 0.78, F: 0.48, G: 0.3, H: 0.55 };
function openAt(t) {
  for (let i = 0; i < SAY.length; i++) {
    const [a, b] = SAY[i]; if (t < a || t > b) continue;
    const u = t - a; for (const c of TRACKS['say' + i].mouthCues) if (u >= c.start && u < c.end) return OPEN[c.value] ?? 0;
  }
  return 0;
}
const level = (t) => (openAt(t) + openAt(t - 0.035) * 0.8 + openAt(t - 0.07) * 0.6 + openAt(t - 0.105) * 0.4) / 2.8;

// Word timings for the caption bar: each phrase's shown words share its time by their syllables.
const WORDS = [];
SAY.forEach(([a, b, shown]) => {
  const ws = shown.split(' '), syl = ws.map((w) => Math.max(1, (w.toLowerCase().match(/[aeiouy]+/g) || []).length + (/[A-Z]{2,}/.test(w) ? w.replace(/[^A-Z]/g, '').length - 1 : 0)));
  const tot = syl.reduce((x, y) => x + y, 0); let s = a;
  ws.forEach((w, i) => { const d = (b - a) * syl[i] / tot; WORDS.push({ w, a: s, b: s + d }); s += d; });
});

const CUES = [
  { t: 0.3, who: 'all', do: 'look', dir: 'camera' },
  { t: 0.6, who: 'all', do: 'expression', name: 'smile', dur: 1.6 },
  { t: 1.65, who: 'all', do: 'nod', amount: 0.45 },
  ...SAY.map(([a, b], i) => ({ t: a, who: 'all', do: 'speak', track: 'say' + i, dur: b - a })),
  { t: 6.2, who: 'all', do: 'openPalms', dur: 3.2 },
  { t: 12.1, who: 'all', do: 'nod', amount: 0.8 },
  { t: 12.1, who: 'all', do: 'expression', name: 'smile', dur: 2.9 },
];

// The grid, per orientation. top: the label band; cap: the caption bar's height; tag: the name tag's height.
const GRID = {
  land: { cols: 3, rows: 2, m: 16, g: 12, top: 60, cap: 74, tag: 38, capS: 19, tagS: 18, markS: 24, labS: 18 },
  port: { cols: 2, rows: 3, m: 14, g: 12, top: 104, cap: 128, tag: 40, capS: 21, tagS: 18, markS: 30, labS: 17 },
};
function panels(w, h, G) {
  const pw = (w - 2 * G.m - (G.cols - 1) * G.g) / G.cols, ph = (h - G.top - G.cap - G.g - (G.rows - 1) * G.g) / G.rows, out = [];
  for (let i = 0; i < 6; i++) { const c = i % G.cols, r = Math.floor(i / G.cols); const x = Math.round(G.m + c * (pw + G.g)), y = Math.round(G.top + r * (ph + G.g)); out.push({ x, y, w: Math.round(pw), h: Math.round(ph - G.tag), th: G.tag }); }
  return out;
}

export async function create({ canvas, reduced }) {
  const [data] = await Promise.all([loadData(), loadInter()]);
  const ids = PANELS.map((p) => p.id);
  // far apart on a flat floor, so no camera ever sees a neighbour; each variant a deep copy of its library character
  const specs = PANELS.map((pn, i) => {
    const s = JSON.parse(JSON.stringify(data.characters.presenters.find((p) => p.id === pn.base)));
    s.id = pn.id; s.slot = [(i - 2.5) * 6, 0];
    if (pn.suit) s.looks.outfit.color = pn.suit; if (pn.trousers) s.looks.trousers = pn.trousers;
    return s;
  });
  const stage = new Stage(canvas, specs, { set: false, flat: true, background: NAVY, shadows: false });
  const renderer = stage.renderer, scene = stage.scene, disposables = [], keep = (x) => { disposables.push(x); return x; };
  const director = new Director({ specs, moves: data.moves, chars: stage.byId, tracks: TRACKS,
    chor: { duration: SECONDS, auto: { idle: true, blink: true, fidget: false }, groups: { all: ids }, beats: [], camera: [], cues: CUES.slice().sort((a, b) => a.t - b.t) } });

  // Tejo's variants: hide the glow shell (the additive copy of the body, pushed out along its normals); make the motes
  // fine sparks or remove them; switch off the projector's cone and its floor ring. The library is not changed.
  // design.c, round 2: the translucent half of "scuba gear" is see-through skin, so the body is near-solid (nothing behind
  // shows through the torso) and the scanlines are thinner and quieter; the hologram feel stays in the edge glow and the cone.
  const SOLID = new Map(), solid = (m) => {
    if (!SOLID.has(m)) {
      const fs = m.fragmentShader.replace('float scan = 0.72 + 0.28 * step(0.45, fract(vW.y * 46.0 - uTime * 0.9));', 'float scan = 0.92 + 0.08 * step(0.7, fract(vW.y * 46.0 - uTime * 0.9));')
        .replace('a = (0.42 + 0.58 * f) * scan * flick;', 'a = (0.9 + 0.1 * f) * scan * flick;');
      if (fs === m.fragmentShader) throw new Error('hologram shader changed: update newsreel-presenters-2');
      SOLID.set(m, new T3.ShaderMaterial({ vertexShader: m.vertexShader, fragmentShader: fs, vertexColors: true, transparent: true, side: m.side, uniforms: m.uniforms }));   // the same uniforms, so time and effects still drive it
    }
    return SOLID.get(m);
  };
  PANELS.forEach((pn) => {
    if (pn.base !== 'holo') return; const c = stage.byId[pn.id];
    c.object.traverse((o) => {
      const u = o.material && o.material.uniforms;
      if (o.isMesh && u && u.uShell && u.uShell.value === 0 && o.material.fragmentShader) o.material = solid(o.material);
      if (pn.shell === false && o.isMesh && u && u.uShell && u.uShell.value > 0) o.visible = false;
      if (o.isPoints && u && u.uSize) {
        if (!pn.motes) o.visible = false;
        else { const box = { value: 1.6 }; Object.defineProperty(u.uSize, 'value', { get: () => box.value, set: (v) => { box.value = v * 0.3; } }); }
        if (!pn.light && o.parent) o.parent.children.forEach((k) => { if (k !== o && (k.material.blending === T3.AdditiveBlending || (k.material.isMeshBasicMaterial))) k.visible = false; });
      }
    });
  });

  // a mini desk in front of each: navy body, an amber lip, a pale top
  const DH = 1.12, deskGeo = keep(new T3.BoxGeometry(1.5, DH, 0.24)), topGeo = keep(new T3.BoxGeometry(1.58, 0.03, 0.3)), lipGeo = keep(new T3.BoxGeometry(1.58, 0.035, 0.02));
  const deskMat = keep(new T3.MeshStandardMaterial({ color: '#16304a', roughness: 0.6 })), topMat = keep(new T3.MeshStandardMaterial({ color: '#d9dde2', roughness: 0.4 })), lipMat = keep(new T3.MeshBasicMaterial({ color: AMBER }));
  const edgeMat = keep(new T3.MeshBasicMaterial({ color: '#16304a' }));
  specs.forEach((s, i) => {
    const x = s.slot[0], z = s.slot[1] + 0.48;   // its back clears the open palms
    // on the light backdrop, a navy line along the desk top's back edge, so the pale top keeps its edge (design.c)
    if (PANELS[i].deskEdge) { const e = new T3.Mesh(lipGeo, edgeMat); e.position.set(x, DH + 0.032, z - 0.15); scene.add(e); }
    const d = new T3.Mesh(deskGeo, deskMat); d.position.set(x, DH / 2, z); scene.add(d);
    const tp = new T3.Mesh(topGeo, topMat); tp.position.set(x, DH + 0.015, z); scene.add(tp);
    const lp = new T3.Mesh(lipGeo, lipMat); lp.position.set(x, DH - 0.06, z + 0.13); scene.add(lp);
  });

  // the HUD: every word and the waveform panel, drawn on a 2D canvas and laid over the 3D in one quad
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), L = makeLayer(hud), { txt, tw, rrect } = L;
  const hudTex = keep(new T3.CanvasTexture(hudCv)); hudTex.colorSpace = T3.SRGBColorSpace; hudTex.minFilter = T3.LinearFilter; hudTex.generateMipmaps = false;
  const hudScene = new T3.Scene(), hudCam = new T3.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  hudScene.add(new T3.Mesh(keep(new T3.PlaneGeometry(2, 2)), keep(new T3.MeshBasicMaterial({ map: hudTex, transparent: true, depthTest: false, depthWrite: false }))));
  const bgCol = new T3.Color();

  // head and shoulders at the desk; a squarer panel (portrait) steps back and up, so the desk stays a strip
  const shot = (x, aspect) => { return aspect < 1.4 ? { pos: [x, 1.58, 2.45], look: [x, 1.47, 0], fov: 28 } : { pos: [x, 1.5, 2.0], look: [x, 1.42, 0], fov: 28 }; };

  function waveform(p, t) {
    const cx = p.x + p.w / 2, cy = p.y + p.h * 0.42, R = Math.min(p.w, p.h) * 0.2, lv = level(t);
    const nod = Math.sin(Math.PI * prog(t, 12.1, 12.7)) + 0.35 * Math.sin(Math.PI * prog(t, 1.65, 2.05));   // its "nod": a dip
    const r0 = R * (1 - 0.12 * nod), speaking = SAY.some(([a, b]) => t > a - 0.1 && t < b + 0.1);
    const g = hud.createRadialGradient(cx, cy, r0 * 0.2, cx, cy, r0 * 2.2); g.addColorStop(0, `rgba(255,200,87,${0.10 + 0.22 * lv})`); g.addColorStop(1, 'rgba(255,200,87,0)');
    hud.fillStyle = g; hud.fillRect(p.x, p.y, p.w, p.h);
    hud.fillStyle = `rgba(255,200,87,${0.10 + 0.12 * lv})`; hud.beginPath(); hud.arc(cx, cy, r0, 0, Math.PI * 2); hud.fill();
    // the ring: radial spikes that follow the cues, phased by angle and time (pure functions of t)
    for (const [k, a, wdt] of [[1, 1, 3], [0.6, 0.45, 2]]) {
      hud.beginPath();
      for (let i = 0; i <= 120; i++) {
        const th = (i / 120) * Math.PI * 2, n = Math.sin(th * 6 + t * 7) * 0.5 + Math.sin(th * 11 - t * 11) * 0.3 + Math.sin(th * 17 + t * 5) * 0.2;
        const r = r0 * (1 + 0.04 * Math.sin(t * 2.1)) + R * (0.05 + 0.42 * lv * k) * (0.6 + 0.4 * n) * (speaking ? 1 : 0.35);
        const x = cx + Math.cos(th) * r, y = cy + Math.sin(th) * r; if (i) hud.lineTo(x, y); else hud.moveTo(x, y);
      }
      hud.closePath(); hud.strokeStyle = `rgba(255,200,87,${a})`; hud.lineWidth = wdt; hud.stroke();
    }
    hud.strokeStyle = TEAL; hud.lineWidth = 2; hud.beginPath(); hud.arc(cx, cy, r0 * 0.55, 0, Math.PI * 2); hud.stroke();
    // the words as type under the circle: the current phrase, the spoken words bright, the current one amber
    const ph = SAY.findIndex(([a, b], i) => t >= a - 0.25 && t < (SAY[i + 1] ? SAY[i + 1][0] - 0.25 : b + 0.6));
    const size = Math.round(Math.min(p.w, p.h * 1.3) * 0.075), y0 = cy + R * 1.75;
    if (ph < 0) { const s2 = Math.round(size * 0.85), mw = L.markW(s2); hud.globalAlpha = t < 1 ? 1 : sstep(prog(t, 12.4, 13)); L.mark(cx - mw / 2, y0 + s2 * 0.5, s2); hud.globalAlpha = 1; return; }
    const ws = WORDS.filter((x) => x.a >= SAY[ph][0] - 0.01 && x.b <= SAY[ph][1] + 0.01), lines = []; let line = [], lw = 0;
    for (const x of ws) { const ww = tw(x.w + ' ', size, 700); if (line.length && lw + ww > p.w * 0.86) { lines.push([line, lw]); line = []; lw = 0; } line.push(x); lw += ww; }
    lines.push([line, lw]);
    lines.forEach(([ln, wd], j) => { let x = cx - wd / 2; for (const wo of ln) { const c = t >= wo.a && t < wo.b ? AMBER : t >= wo.b ? INK : 'rgba(244,241,232,0.28)'; txt(wo.w, x, y0 + j * size * 1.25, size, 700, c); x += tw(wo.w + ' ', size, 700); } });
  }

  function caption(w, h, G, t) {
    const y0 = h - G.cap; hud.fillStyle = '#050a11'; hud.fillRect(0, y0, w, G.cap); hud.fillStyle = AMBER; hud.fillRect(0, y0, w, 2);
    const s = G.capS, lab = 'THE LINE', lw = tw(lab, s * 0.72, 800, 1.5) + 26;
    hud.fillStyle = TEAL; hud.fillRect(0, y0 + 2, lw, G.cap - 2); txt(lab, 13, y0 + G.cap / 2 + s * 0.26, s * 0.72, 800, NAVY, 'left', 1.5);
    const x0 = lw + 18, maxW = w - x0 - 16; const lines = []; let line = [], cw = 0;
    for (const x of WORDS) { const ww = tw(x.w + ' ', s, 600); if (line.length && cw + ww > maxW) { lines.push(line); line = []; cw = 0; } line.push(x); cw += ww; }
    lines.push(line);
    const lh = s * 1.35, top = y0 + (G.cap - lines.length * lh) / 2 + s * 0.98;
    lines.forEach((ln, j) => { let x = x0; for (const wo of ln) { const c = t >= wo.a && t < wo.b ? AMBER : t >= wo.b ? INK : 'rgba(184,198,212,0.45)'; txt(wo.w, x, top + j * lh, s, 600, c); x += tw(wo.w + ' ', s, 600); } });
  }

  function render(t0, w, h) {
    const t = reduced ? 7.2 : clamp(t0, 0, SECONDS);
    const portrait = h > w, G = portrait ? GRID.port : GRID.land, P = panels(w, h, G);
    stage.setSize(w, h);
    if (hudCv.width !== w || hudCv.height !== h) { hudCv.width = w; hudCv.height = h; }
    // the whole frame navy, then each panel
    renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h); renderer.setClearColor(NAVY, 1); renderer.clear();
    const f = director.frame(t);
    renderer.setScissorTest(true);
    PANELS.forEach((pn, i) => {
      if (!pn.id) return; const p = P[i], ch = stage.byId[pn.id], yb = h - p.y - p.h;
      renderer.setViewport(p.x, yb, p.w, p.h); renderer.setScissor(p.x, yb, p.w, p.h);
      scene.background = bgCol.set(pn.bg); ch.style.setRes(p.w, p.h);
      stage.camera.aspect = p.w / p.h; stage.setCamera(shot(ch.slot[0], p.w / p.h));
      stage.render(f.poses, f.springs, t, pn.id);
    });
    renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h);

    // ---- HUD ----
    hud.setTransform(1, 0, 0, 1, 0, 0); hud.clearRect(0, 0, w, h); hud.textBaseline = 'alphabetic'; hud.globalAlpha = 1;
    // the top band: the mark and the one label for the whole frame
    if (portrait) { L.mark(G.m + 4, 44, G.markS); txt(FRAME_LABEL, G.m + 4, 82, G.labS, 600, INK); }
    else { const mw = L.mark(G.m + 4, 40, G.markS); txt(FRAME_LABEL, w - G.m - 4, 38, G.labS, 600, INK, 'right'); hud.fillStyle = AMBER; hud.fillRect(G.m + 4, 46, mw, 3); }
    // the waveform panel, the frames and the name tags
    PANELS.forEach((pn, i) => {
      const p = P[i];
      if (!pn.id) { hud.fillStyle = pn.bg; hud.fillRect(p.x, p.y, p.w, p.h); waveform(p, t); }
      hud.strokeStyle = 'rgba(244,241,232,0.16)'; hud.lineWidth = 1; hud.strokeRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1);
      const ty = p.y + p.h; hud.fillStyle = 'rgba(5,10,17,0.92)'; hud.fillRect(p.x, ty, p.w, p.th); hud.fillStyle = AMBER; hud.fillRect(p.x, ty, p.w, 2);
      const s = G.tagS, by = ty + p.th / 2 + s * 0.38, nx = p.x + 12;
      hud.fillStyle = AMBER; rrect(nx, ty + (p.th - s * 1.3) / 2 + 1, s * 1.3, s * 1.3, 4); hud.fill(); txt(String(i + 1), nx + s * 0.65, by, s * 0.82, 800, NAVY, 'center');
      const x1 = nx + s * 1.3 + 9; txt(pn.name, x1, by, s, 700, INK); const x2 = x1 + tw(pn.name, s, 700);
      let st = ' · ' + pn.style, ss = s * 0.9; while (ss > 11 && x2 + tw(st, ss, 400) > p.x + p.w - 10) ss -= 0.5;
      txt(st, x2, by, ss, 400, SOFT);
    });
    caption(w, h, G, t);
    hudTex.needsUpdate = true;
    renderer.autoClear = false; renderer.render(hudScene, hudCam); renderer.autoClear = true;
  }

  function dispose() { for (const d of disposables) d.dispose(); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); renderer.dispose(); }
  return { render, dispose };
}
