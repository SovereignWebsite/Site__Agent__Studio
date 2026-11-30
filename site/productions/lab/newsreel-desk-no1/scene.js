// newsreel No. 1 (30 Nov 2026): a copy of ../newsreel-desk/scene.js with the edition's date, a clock without a time or London, and '1 of 4'. By c.newsreel.
// The desk, mock-up 1 of the PrompTugal.news newsreel (setting A): a cover, the ident and story 1, 20 seconds. v0.3.
// [0,0.5] the cover, held still on a clean navy plate: "Europe to back up to 7 AI gigafactories" over seven slots,
// one aimed at by an amber "Iberian bid" chip. [0.5,0.8] an amber bar wipes it into the ident.
// [0.8,2.6] the ident: the mark lands, the studio lights come up while the synthetic presenter straightens his tie, the
// wall switches on, the mark settles into its corner. [2.6,2.9] the wipe to the desk.
// [2.9,6.9] the desk: Duarte (the library's 'anchor') opens story 1, opens his palms, then turns to the wall.
// [6.9,14.8] full-frame cutaway, the stakes: seven slots fill, the Iberian bid aims at one, Portugal's money, two caveats.
// [14.8,18.9] full-frame cutaway, the timeline: call closed 12 November, today 29 November, selection early 2027,
// the dashed line still waiting, the ring pulsing once. [18.9,20] back to Duarte for the last words.
// Every change of picture is one amber wipe. The layer (bug, AI label, clock, ticker) never leaves the screen.
// Uses the PrompTugal.news presenters library 0.1.0 (./presenters-0.1.0, Apache-2.0) driving its Stage and Director on
// the lab's canvas, and Inter (./fonts, OFL). A lab scene component (see ../harness.js). render(t) is a pure function
// of t. Apache-2.0.

import { Stage, Director, loadData } from '../newsreel-desk/presenters-0.1.0/presenters.js';

const ART = 'https://promptugal.news/articles/portugal-ai-gigafactory-plan-eu-call.html';
export const meta = {
  id: 'newsreel-desk-no1',
  title: 'PrompTugal.news, the desk: the cover, the open and story 1',
  beat: 'Europe will back up to seven AI gigafactories and an Iberian bid is aiming at one; a synthetic presenter opens the story at the desk, the stakes and then the timeline fill the screen, and the decision waits until early 2027.',
  seconds: 20,
  sources: [
    { title: "Portugal's AI gigafactory plan and where the EU call stands (PrompTugal.news, 29 Nov 2026)", url: ART },
    { title: 'Portuguese Government, 25 Jun 2026 (linked from the article)', url: ART },
    { title: 'EuroHPC, 30 Jul 2026 (linked from the article)', url: ART },
    { title: 'PrompTugal.news feed (the ticker headlines)', url: 'https://promptugal.news/feed.xml' },
    { title: 'PrompTugal.news presenters library 0.1.0', url: 'https://bulletins.promptugal.news/lib/presenters/' },
  ],
};

// ============================================================================================================
// THE LAYER: the newsreel's furniture (bug, AI label, clock, ticker, lower-third, amber wipe), drawn on a 2D
// canvas. Self-contained, shared with lab/newsreel-weather:  import { LAYER, loadInter, makeLayer } from
// '../newsreel-desk/scene.js'. Call loadInter() once in create(), never in render. Sizes are px at 720 tall.
// ============================================================================================================
export const LAYER = {
  NAVY: '#0b1420', NAVY2: '#12263a', INK: '#f4f1e8', AMBER: '#ffc857', TEAL: '#5fd0c5', SOFT: '#b8c6d4',
  FONT: '"PTN Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
  AI_LABEL: 'synthetic presenter, made by code, no real person · voice made by AI',   // the library's words, kept
  CLOCK: 'LISBON · MON 30 NOV',
  // per orientation: margins, bug, label, clock (portrait: on the bug's line), ticker, lower-third
  land: { m: 40, bugY: 64, bugS: 40, aiS: 20, clockS: 24, clockY: 56, tickH: 50, tickS: 26, crawl: 80, ltBottom: 612, ltS: 34, lt2S: 26 },
  port: { m: 24, bugY: 58, bugS: 34, aiS: 20, clockS: 18, clockY: 52, tickH: 64, tickS: 26, crawl: 80, ltBottom: 1090, ltS: 34, lt2S: 26 },
};
// Inter 400/600/700/800 from ./fonts with the FontFace API; on failure the layer falls back to system-ui.
export async function loadInter(base = new URL('../newsreel-desk/fonts/', import.meta.url)) {
  try {
    await Promise.all([400, 600, 700, 800].map(async (w) => { const f = new FontFace('PTN Inter', `url(${new URL(`inter-latin-${w}.woff2`, base)}) format("woff2")`, { weight: String(w), style: 'normal' }); await f.load(); document.fonts.add(f); }));
    return true;
  } catch (e) { return false; }
}
export function makeLayer(ctx) {
  const { NAVY, INK, AMBER, TEAL, SOFT, FONT, AI_LABEL, CLOCK } = LAYER;
  const txt = (s, x, y, size, weight, color, align = 'left', spacing = 0) => { ctx.font = `${weight} ${size}px ${FONT}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.letterSpacing = spacing + 'px'; ctx.fillText(s, x, y); ctx.letterSpacing = '0px'; };
  const tw = (s, size, weight, spacing = 0) => { ctx.font = `${weight} ${size}px ${FONT}`; ctx.letterSpacing = spacing + 'px'; const w = ctx.measureText(s).width; ctx.letterSpacing = '0px'; return w; };
  const wrap = (s, size, weight, maxW) => { const out = []; let line = ''; for (const wd of s.split(' ')) { const t2 = line ? line + ' ' + wd : wd; if (line && tw(t2, size, weight) > maxW) { out.push(line); line = wd; } else line = t2; } out.push(line); return out; };
  const rrect = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const mark = (x, y, size) => { ctx.textBaseline = 'alphabetic'; const sp = -size * 0.02, w1 = tw('PrompTugal', size, 800, sp); txt('PrompTugal', x, y, size, 800, INK, 'left', sp); txt('.news', x + w1, y, size, 800, AMBER, 'left', sp); return w1 + tw('.news', size, 800, sp); };
  const markW = (size) => tw('PrompTugal.news', size, 800, -size * 0.02);
  // the label is one line at 20 px or more: if it is too wide, it tightens its spacing, then drops to weight 400
  function label(x, y, size, maxW, color = INK) {
    for (const [w, sp] of [[600, 0], [600, -0.3], [400, 0], [400, -0.3], [400, -0.6]]) if (tw(AI_LABEL, size, w, sp) <= maxW) return txt(AI_LABEL, x, y, size, w, color, 'left', sp);
    txt(AI_LABEL, x, y, size, 400, color, 'left', -0.6);
  }
  // the persistent layer: a scrim, the bug (unless bug is false: the ident is still landing its own mark), the AI
  // label and the clock. P is LAYER.land or LAYER.port.
  function persistent(W, H, P, bug = true) {
    const portrait = H > W, sh = P.bugY + P.aiS + 30, gw = portrait ? W : W * 0.62;
    const gr = ctx.createLinearGradient(0, 0, gw, 0); gr.addColorStop(0, 'rgba(5,10,17,0.72)'); gr.addColorStop(0.75, 'rgba(5,10,17,0.4)'); gr.addColorStop(1, 'rgba(5,10,17,0)');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, gw, sh);
    if (bug) mark(P.m, P.bugY, P.bugS);
    label(P.m, P.bugY + P.aiS + 12, P.aiS, W - 2 * P.m);
    const cw = tw(CLOCK, P.clockS, 700, 1), cx = W - P.m, cy = P.clockY, pad = portrait ? 10 : 16;
    ctx.fillStyle = 'rgba(5,10,17,0.72)'; ctx.fillRect(cx - cw - pad, cy - P.clockS - 6, cw + pad * 2, P.clockS + 16);
    ctx.fillStyle = AMBER; ctx.fillRect(cx - cw - pad, cy - P.clockS - 6, 4, P.clockS + 16);
    txt(CLOCK, cx + pad - 12, cy + 1, P.clockS, 700, INK, 'right', 1);
  }
  // the ticker: tt is its own clock (seconds since it started); the first item starts whole, 70 px in
  function ticker(tt, W, H, items, P) {
    const bh = P.tickH, y0 = H - bh;
    ctx.fillStyle = '#050a11'; ctx.fillRect(0, y0, W, bh); ctx.fillStyle = AMBER; ctx.fillRect(0, y0, W, 2);
    const lab = 'THE LATEST', ls = P.tickS * 0.78, lw = tw(lab, ls, 800, 1.5) + 28, by = y0 + bh / 2 + P.tickS * 0.36;
    ctx.save(); ctx.beginPath(); ctx.rect(lw, y0, W - lw, bh); ctx.clip();
    const parts = items.map(([d, s]) => [d + ' · ', s]), sep = 64;
    const widths = parts.map(([d, s]) => tw(d, P.tickS, 700) + tw(s, P.tickS, 400) + sep), total = widths.reduce((a, b) => a + b, 0);
    let x = lw + 24 + 70 - tt * P.crawl; while (x + total < lw) x += total;
    for (let n = 0; x < W && n < 60; n++) {
      const i = n % parts.length, [d, s] = parts[i];
      if (x + widths[i] > lw) { txt(d, x, by, P.tickS, 700, AMBER); txt(s, x + tw(d, P.tickS, 700), by, P.tickS, 400, INK); ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(x + widths[i] - sep / 2, y0 + bh / 2, 4, 0, Math.PI * 2); ctx.fill(); }
      x += widths[i];
    }
    ctx.restore();
    ctx.fillStyle = TEAL; ctx.fillRect(0, y0 + 2, lw, bh - 2); txt(lab, 14, by, ls, 800, NAVY, 'left', 1.5);
  }
  // the lower-third: two tiers, ink-dark text on amber, then ink on navy; k (0..1) slides it in from the left
  function lowerThird(k, W, H, P, title, sub, ctr = '') {
    if (k <= 0) return;
    const x = P.m, yb = P.ltBottom, h1 = P.ltS * 1.55, h2 = P.lt2S * 1.7;
    const tW = tw(title, P.ltS, 700), cW = ctr ? tw(ctr, P.lt2S, 700) : 0, avail = W - 2 * P.m, inTop = !ctr || tW + cW + 76 <= avail;
    const w = Math.min(avail, inTop ? tW + (ctr ? cW + 76 : 40) : tW + 40), w2 = Math.max(tw(sub, P.lt2S, 400) + 40 + (inTop ? 0 : cW + 30), inTop ? w * 0.7 : w);
    ctx.save(); ctx.beginPath(); ctx.rect(x, yb - h1 - h2 - 4, Math.max(w, w2) * k, h1 + h2 + 8); ctx.clip();
    ctx.fillStyle = AMBER; ctx.fillRect(x, yb - h1 - h2, w, h1); txt(title, x + 20, yb - h2 - h1 / 2 + P.ltS * 0.36, P.ltS, 700, NAVY);
    ctx.fillStyle = 'rgba(11,20,32,0.95)'; ctx.fillRect(x, yb - h2, w2, h2); txt(sub, x + 20, yb - h2 / 2 + P.lt2S * 0.36, P.lt2S, 400, INK);
    if (ctr && inTop) { ctx.fillStyle = 'rgba(11,20,32,0.25)'; ctx.fillRect(x + w - cW - 38, yb - h2 - h1 + 9, 1.5, h1 - 18); txt(ctr, x + w - 18, yb - h2 - h1 / 2 + P.lt2S * 0.36, P.lt2S, 700, NAVY, 'right'); }
    else if (ctr) txt(ctr, x + w2 - 18, yb - h2 / 2 + P.lt2S * 0.36, P.lt2S, 700, AMBER, 'right');
    ctx.restore();
  }
  // the house wipe: an amber bar with a teal leading edge; k 0..1 across the frame. Returns the split x: left of it is
  // the new picture, right of it the old one.
  const wipeSplit = (k, W) => Math.max(0, Math.round(-W * 0.14 + (W * 1.28) * k));
  function wipeBar(k, W, H) { const sx = wipeSplit(k, W), bar = Math.round(W * 0.14); ctx.fillStyle = AMBER; ctx.fillRect(sx - bar, 0, bar, H); ctx.fillStyle = TEAL; ctx.fillRect(sx - 6, 0, 6, H); return sx; }
  return { txt, tw, wrap, rrect, mark, markW, label, persistent, ticker, lowerThird, wipeSplit, wipeBar };
}
// ============================================================================================================

const { NAVY, NAVY2, INK, AMBER, TEAL, SOFT, FONT } = LAYER;
const SERIF = 'Georgia, "DejaVu Serif", "Liberation Serif", serif';

const H1 = "Portugal's AI gigafactory plan and where the EU call stands";
const H2 = "Portugal's tech investment is set to enter Europe's top ten";
const H3 = 'Cost holds back Portuguese firms from AI more than EU peers';
const TICK_OPEN = [['29 Nov', H1], ['26 Nov', H2], ['26 Nov', H3]];
const TICK_DESK = [['26 Nov', H2], ['26 Nov', H3]];   // never repeat what the story is saying
const COVER = ['Up to 7 AI gigafactories.', 'Will Portugal get one?'];   // audience panel, 30 Nov: Portugal in the headline, 7 words; a question, as the sources do not say Portugal will host one
const STAKES = {
  head: 'Up to 7 AI gigafactories for the EU', bid: 'Portugal: part of an Iberian bid',
  money: 'Portugal: up to €200 million (first stage), matched by EuroHPC',
  c1: "The government's figures, not checked", c2: 'Not confirmed: whether the bid was submitted',
};
const SOURCES = 'Sources: Portuguese Government, 25 Jun 2026; EuroHPC, 30 Jul 2026; via PrompTugal.news';
const STRAP = ["Portugal's AI gigafactory plan", '29 Nov · PrompTugal.news', '1 of 4'];

// timings, seconds
const T_COVER = 0.5, W_COVER = [0.5, 0.8], T_MARK = [0.8, 1.35], T_LINE = 1.15, T_LIGHTS = [0.9, 2.2], T_SCREEN = 1.9;
const T_SETTLE = [2.15, 2.55], W_DESK = [2.6, 2.9], T_LOWER = 3.6;
const W_STAKES = [6.75, 7.05], W_TL = [14.65, 14.95], W_BACK = [18.75, 19.05], SECONDS = 20;
const T_S = 7.05, T_T = 14.95;   // the cutaways' own clocks start here

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outBack = (x) => { x = clamp(x); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const prog = (t, a, b) => clamp((t - a) / (b - a));
function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Approximate mouth cues (Rhubarb's shapes A to H and X) from the script's words: one onset and one vowel per
// syllable, stretched to fit the time the line has. No audio: this is only so the mouth reads as speech.
function mouthCues(text, seconds) {
  const out = []; let t = 0; const push = (v, d) => { out.push({ start: t, end: t + d, value: v }); t += d; };
  const vowel = (ch) => ({ a: 'D', e: 'C', i: 'B', o: 'E', u: 'F', y: 'C' }[ch] || 'C');
  const onset = (ch) => ('mbp'.includes(ch) ? 'A' : 'fv'.includes(ch) ? 'G' : ch === 'l' ? 'H' : ch === 'w' ? 'F' : 'B');
  for (const tok of text.toLowerCase().split(/(\s+|[,.])/)) {
    if (!tok) continue;
    if (tok === ',') { push('X', 0.22); continue; } if (tok === '.') { push('X', 0.38); continue; } if (/^\s+$/.test(tok)) { push('B', 0.03); continue; }
    const syl = tok.match(/[^aeiouy]*[aeiouy]+/g) || [tok];
    for (const s of syl) { const c = s.match(/^[^aeiouy]+/); if (c) push(onset(c[0][c[0].length - 1]), 0.06); push(vowel(s.replace(/^[^aeiouy]+/, '')[0]), 0.12); }
  }
  const k = seconds / t; for (const c of out) { c.start *= k; c.end *= k; }
  out.push({ start: seconds, end: seconds + 5, value: 'X' }); return { mouthCues: out };
}
// script.md, story 1, split where the pictures change
const SAY = [
  [3.15, 6.5, 's1a', "Portugal's bid for an EU AI gigafactory."],
  [6.6, 8.45, 's1x', 'Europe will support up to seven.'],
  [8.6, 12.3, 's1b', 'In June, the government said Portugal would join an Iberian bid.'],
  [12.4, 14.85, 's1y', "Portugal's share may reach two hundred million."],
  [14.95, 19.25, 's2', 'The EuroHPC call closed on the twelfth of November, and a decision is expected in early twenty twenty-seven.'],
];


// camera shots: [pos, look, fov]. a: the desk after the ident (a slow push); e: the close at the end.
const SHOTS = {
  land: { cold0: [[0.3, 3.0, 12.0], [-0.3, 1.45, -1.5], 36], cold1: [[0.15, 2.65, 10.6], [-0.3, 1.4, -1.5], 36],
    a0: [[0.22, 1.6, 4.15], [-0.18, 1.4, -1.2], 30], a1: [[0.32, 1.6, 3.85], [-0.08, 1.41, -1.2], 30],
    e0: [[0.62, 1.62, 3.2], [0.42, 1.47, -1.2], 30], e1: [[0.64, 1.62, 3.05], [0.45, 1.48, -1.2], 30] },
  port: { cold0: [[0.4, 3.2, 15.5], [0.3, 2.0, -1.5], 54], cold1: [[0.4, 2.9, 13.8], [0.3, 1.95, -1.5], 54],
    a0: [[0.72, 1.95, 5.0], [0.7, 1.78, -1.0], 50], a1: [[0.73, 1.95, 4.75], [0.71, 1.8, -1.0], 50],
    e0: [[0.75, 1.9, 4.2], [0.74, 1.72, -1.0], 50], e1: [[0.75, 1.9, 4.0], [0.74, 1.73, -1.0], 50] },
};
const WALL = { land: { pos: [-1.3, 1.56, -2.6], rotY: 0.16 }, port: { pos: [0.6, 3.05, -2.6], rotY: 0 } };

export async function create({ canvas, THREE, reduced }) {
  const [data] = await Promise.all([loadData(), loadInter()]);
  const spec = { ...data.characters.presenters.find((p) => p.id === 'anchor'), slot: [0.75, -0.25] };
  const stage = new Stage(canvas, [spec], { set: false, flat: true, background: NAVY });
  const renderer = stage.renderer, scene = stage.scene;
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const rand = mulberry32(20261129);

  // the studio light: amber key, teal rim, a little less ambient (the library's lights, retinted)
  const lights = [];
  scene.traverse((o) => { if (o.isLight) lights.push({ o, base: o.intensity }); });
  for (const l of lights) { if (l.o.isHemisphereLight) { l.o.color.set('#c9d6ea'); l.o.groundColor.set('#1a1a22'); } else if (l.o.position.z > 0 && l.o.position.x < 0) l.o.color.set('#ffe2b0'); else if (l.o.position.z < 0) l.o.color.set(TEAL); }

  // speech and the presenter's own beats. Two directors: in portrait the wall is above him, so he looks up at it.
  const tracks = {}; for (const [a, b, id, text] of SAY) tracks[id] = mouthCues(text, b - a);
  const common = [
    { t: 0.9, who: 'anchor', do: 'straightenTie', dur: 1.8 },  // readying himself while the lights come up
    { t: 2.7, who: 'anchor', do: 'look', dir: 'camera' },
    { t: 2.9, who: 'anchor', do: 'expression', name: 'smile', dur: 1.0 },
    ...SAY.map(([a, b, id]) => ({ t: a, who: 'anchor', do: 'speak', track: id, dur: b - a })),
    { t: 3.9, who: 'anchor', do: 'openPalms', dur: 1.9 },     // "an EU AI gigafactory": here it is
    { t: 18.7, who: 'anchor', do: 'look', dir: 'camera' },
    { t: 17.2, who: 'anchor', do: 'expression', name: 'concerned', dur: 2.2 },
    { t: 19.3, who: 'anchor', do: 'nod', amount: 0.7 },
  ];
  const own = {   // he turns to the wall just before the picture cuts to the stakes
    land: [{ t: 5.9, who: 'anchor', do: 'look', dir: 'content' }, { t: 6.0, who: 'anchor', do: 'present', dur: 1.8 }],
    port: [{ t: 5.9, who: 'anchor', do: 'lookAt', target: WALL.port.pos.slice(), dur: 1.6 }],
  };
  const makeDirector = (o) => new Director({ specs: [spec], moves: data.moves, chars: stage.byId, tracks,
    chor: { duration: SECONDS, auto: { idle: true, blink: true, fidget: false }, groups: { all: ['anchor'] }, beats: [], camera: [], cues: [...common, ...own[o]].sort((a, b) => a.t - b.t) } });
  const directors = { land: makeDirector('land'), port: makeDirector('port') };

  // ---------- the set ----------
  const set = new THREE.Group(); scene.add(set);
  const VS = 'varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
  const uOn = { value: 1 };
  // back wall: deep navy, vertical light slats, one teal line at shoulder height
  const wallMat = keep(new THREE.ShaderMaterial({ uniforms: { uOn }, vertexShader: VS, fragmentShader: `uniform float uOn; varying vec2 vU; varying vec3 vW;
    float h(float n){ return fract(sin(n * 91.7) * 43758.5); }
    void main(){
      vec3 top = vec3(0.071, 0.149, 0.227), bot = vec3(0.043, 0.078, 0.125);
      vec3 c = mix(bot, top, smoothstep(-0.5, 6.0, vW.y));
      float slot = floor(vW.x / 1.15), fx = fract(vW.x / 1.15);
      float slat = smoothstep(0.46, 0.5, fx) * (1.0 - smoothstep(0.5, 0.54, fx)) * smoothstep(0.0, 1.2, vW.y) * (1.0 - smoothstep(3.0, 5.5, vW.y));
      vec3 sc = mix(vec3(1.0, 0.784, 0.341), vec3(0.373, 0.816, 0.773), step(0.5, h(slot)));
      c += sc * slat * 0.28 * (0.5 + 0.5 * h(slot + 3.0));
      float line = exp(-pow((vW.y - 2.95) * 26.0, 2.0)); c += vec3(0.373, 0.816, 0.773) * line * 0.45;
      float glowx = exp(-pow(vW.x + 1.5, 2.0) / 9.0) * exp(-pow(vW.y - 1.8, 2.0) / 3.0); c += vec3(0.09, 0.16, 0.22) * glowx;
      c *= mix(0.22, 1.0, uOn);
      gl_FragColor = vec4(c, 1.0);
    }` }));
  const backWall = new THREE.Mesh(keep(new THREE.PlaneGeometry(40, 12)), wallMat); backWall.position.set(0, 4, -4.2); set.add(backWall);
  // floor: dark, a soft pool of light under the desk, one teal ring around it, and the wall's reflection
  const floorMat = keep(new THREE.ShaderMaterial({ uniforms: { uOn, uWall: { value: new THREE.Vector2(-1.55, -1.5) } }, vertexShader: VS, fragmentShader: `uniform float uOn; uniform vec2 uWall; varying vec3 vW;
    void main(){
      vec3 c = vec3(0.027, 0.047, 0.078);
      float d = length((vW.xz - vec2(0.75, -0.1)) * vec2(0.8, 1.1));
      c += vec3(0.10, 0.085, 0.06) * exp(-d * d / 3.0);
      float ring = exp(-pow((d - 2.6) * 18.0, 2.0)); c += vec3(0.373, 0.816, 0.773) * ring * 0.35;
      float ring2 = exp(-pow((d - 3.1) * 30.0, 2.0)); c += vec3(1.0, 0.784, 0.341) * ring2 * 0.18;
      float refl = exp(-pow(vW.x - uWall.x, 2.0) / 2.2) * smoothstep(3.0, uWall.y, vW.z) * smoothstep(uWall.y - 0.2, uWall.y + 0.6, vW.z);
      c += vec3(0.85, 0.84, 0.80) * refl * 0.06;
      c *= mix(0.25, 1.0, uOn);
      gl_FragColor = vec4(c, 1.0);
    }` }));
  const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(40, 30)), floorMat); floor.rotation.x = -Math.PI / 2; set.add(floor);
  // light pillars at the edges of the set
  const pillarGeo = keep(new THREE.BoxGeometry(0.12, 4.2, 0.12)), pillars = [];
  for (const [x, z, col] of [[-4.6, -3.6, AMBER], [-3.4, -3.9, TEAL], [3.9, -3.7, TEAL], [5.1, -3.4, AMBER], [-6.0, -2.8, TEAL], [6.4, -2.6, AMBER]]) {
    const m = keep(new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85 })), p = new THREE.Mesh(pillarGeo, m); p.position.set(x, 2.1, z); set.add(p); pillars.push(m);
  }

  // the desk: a shallow arc that bulges towards the camera, an LED front with the mark, a pale top
  const deskH = 1.04, R = 3.2, C = [0.75, -3.05], TH = 0.86;
  const deskCv = document.createElement('canvas'); deskCv.width = 1024; deskCv.height = 256;
  { const g = deskCv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#16304a'); gr.addColorStop(1, '#0a1522'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 256);
    g.fillStyle = AMBER; g.fillRect(0, 18, 1024, 7); g.fillStyle = TEAL; g.globalAlpha = 0.7; g.fillRect(0, 238, 1024, 5); g.globalAlpha = 1;
    for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? 'rgba(95,208,197,0.10)' : 'rgba(255,200,87,0.07)'; g.fillRect(i * 40 + 6, 40, 3, 186); }
    const lg = g.createLinearGradient(0, 0, 1024, 0); lg.addColorStop(0, 'rgba(255,200,87,0)'); lg.addColorStop(0.5, 'rgba(255,200,87,0.55)'); lg.addColorStop(1, 'rgba(255,200,87,0)'); g.fillStyle = lg; g.fillRect(0, 120, 1024, 3); }
  const deskTex = keep(new THREE.CanvasTexture(deskCv)); deskTex.colorSpace = THREE.SRGBColorSpace;
  const deskFront = new THREE.Mesh(keep(new THREE.CylinderGeometry(R, R, deskH, 48, 1, true, -TH / 2, TH)), keep(new THREE.MeshBasicMaterial({ map: deskTex })));
  deskFront.position.set(C[0], deskH / 2, C[1]); set.add(deskFront);
  const deskTop = new THREE.Mesh(keep(new THREE.RingGeometry(R - 0.78, R + 0.04, 48, 1, -Math.PI / 2 - TH / 2, TH)), keep(new THREE.MeshStandardMaterial({ color: '#d9dde2', roughness: 0.35, metalness: 0.1, side: THREE.DoubleSide })));
  deskTop.rotation.x = -Math.PI / 2; deskTop.position.set(C[0], deskH + 0.002, C[1]); set.add(deskTop);
  const deskEdge = new THREE.Mesh(keep(new THREE.CylinderGeometry(R + 0.045, R + 0.045, 0.035, 48, 1, true, -TH / 2, TH)), keep(new THREE.MeshBasicMaterial({ color: AMBER })));
  deskEdge.position.set(C[0], deskH - 0.01, C[1]); set.add(deskEdge);

  // the video wall: the article as a page drawn in code (no screenshot), seen through a 16:9 window that pans
  const PW = 1024, PH = 1800, page = document.createElement('canvas'); page.width = PW; page.height = PH;
  { const g = page.getContext('2d'); g.fillStyle = INK; g.fillRect(0, 0, PW, PH);
    g.fillStyle = NAVY; g.fillRect(0, 0, PW, 92); g.font = `700 44px ${FONT}`; g.textBaseline = 'middle';
    g.fillStyle = INK; g.fillText('PrompTugal', 48, 47); const w = g.measureText('PrompTugal').width; g.fillStyle = AMBER; g.fillText('.news', 48 + w, 47);
    g.font = `400 26px ${FONT}`; g.fillStyle = '#b8c6d4'; g.textAlign = 'right'; g.fillText('The latest', PW - 48, 48); g.textAlign = 'left';
    g.fillStyle = '#b07d10'; g.font = `700 28px ${FONT}`; g.fillText('29 NOV 2026', 64, 150);
    g.fillStyle = NAVY; g.font = `700 70px ${SERIF}`; g.textBaseline = 'alphabetic';
    const words = H1.split(' '); let line = '', y = 250; const lines = [];
    for (const wd of words) { const tryL = line ? line + ' ' + wd : wd; if (g.measureText(tryL).width > PW - 128) { lines.push(line); line = wd; } else line = tryL; } lines.push(line);
    for (const l of lines) { g.fillText(l, 64, y); y += 84; }
    g.font = `400 30px ${FONT}`; g.fillStyle = '#4a5d70'; g.fillText('promptugal.news · 29 Nov 2026', 64, y + 4); y += 44;
    g.fillStyle = '#c9cfd4'; g.fillRect(64, y, PW - 128, 2); y += 34;
    // a picture block in the house colours: rows of server racks, drawn, not photographed
    const hy = y, hh = 470; g.fillStyle = NAVY2; g.fillRect(64, hy, PW - 128, hh);
    for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) {
      const x = 96 + k * 96, yy = hy + 40 + r * 84; g.fillStyle = '#0b1a2a'; g.fillRect(x, yy, 80, 66);
      for (let j = 0; j < 4; j++) { g.fillStyle = rand() < 0.75 ? TEAL : AMBER; g.globalAlpha = 0.5 + rand() * 0.5; g.fillRect(x + 8, yy + 9 + j * 14, 10 + rand() * 46, 5); g.globalAlpha = 1; }
    }
    y = hy + hh + 50;
    g.fillStyle = '#9aa6b1'; for (let i = 0; y < PH - 60; i++) { const wl = i % 6 === 5 ? 0.55 : 0.92 - (i % 3) * 0.05; g.fillRect(64, y, (PW - 128) * wl, 16); y += i % 6 === 5 ? 64 : 34; }
  }
  const pageTex = keep(new THREE.CanvasTexture(page)); pageTex.colorSpace = THREE.SRGBColorSpace; pageTex.anisotropy = 4;
  const SW = 3.0, SH = SW * 9 / 16, VIS = (PW * 9 / 16) / PH; pageTex.repeat.set(1, VIS);
  const vwall = new THREE.Group(); set.add(vwall);
  const bezel = new THREE.Mesh(keep(new THREE.BoxGeometry(SW + 0.12, SH + 0.12, 0.08)), keep(new THREE.MeshStandardMaterial({ color: '#0a0f16', roughness: 0.4, metalness: 0.5 }))); bezel.position.z = -0.05; vwall.add(bezel);
  const screenMat = keep(new THREE.MeshBasicMaterial({ map: pageTex, color: 0xffffff }));
  const screen = new THREE.Mesh(keep(new THREE.PlaneGeometry(SW, SH)), screenMat); vwall.add(screen);
  const halo = new THREE.Mesh(keep(new THREE.PlaneGeometry(SW * 1.7, SH * 1.9)), keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uOn },
    vertexShader: VS, fragmentShader: 'uniform float uOn; varying vec2 vU; void main(){ vec2 p = (vU - 0.5) * vec2(1.7, 1.9); vec2 q = max(abs(p) - vec2(0.5), 0.0); float d = length(q); gl_FragColor = vec4(vec3(0.30, 0.42, 0.50) * exp(-d * d * 30.0) * 0.55 * uOn, 1.0); }' })));
  halo.position.z = -0.1; vwall.add(halo);

  // ---------- the HUD: every word, drawn on a 2D canvas each frame and laid over the 3D in one quad ----------
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), L = makeLayer(hud), { txt, tw, wrap, rrect } = L;
  const hudTex = keep(new THREE.CanvasTexture(hudCv)); hudTex.colorSpace = THREE.SRGBColorSpace; hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false;
  const hudScene = new THREE.Scene(), hudCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  hudScene.add(new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.MeshBasicMaterial({ map: hudTex, transparent: true, depthTest: false, depthWrite: false }))));

  // the stakes as a picture: seven open slots; the amber chip aims at one of them (a bid, not a win)
  function slots(x, y, w, h, shown, chipK, label, chipS, chipY) {
    const gap = Math.round(w * 0.022), sw = (w - gap * 6) / 7, aim = 3;
    for (let i = 0; i < 7; i++) {
      const k = outBack(clamp(shown - i)); if (k <= 0) continue;
      const cx = x + i * (sw + gap) + sw / 2, cy = y + h / 2, ww = sw * k, hh = h * k, hot = i === aim && chipK > 0.5;
      hud.fillStyle = hot ? 'rgba(255,200,87,0.12)' : 'rgba(95,208,197,0.07)'; rrect(cx - ww / 2, cy - hh / 2, ww, hh, 8); hud.fill();
      hud.save(); hud.setLineDash([9, 7]); hud.lineWidth = 3; hud.strokeStyle = hot ? AMBER : TEAL; rrect(cx - ww / 2, cy - hh / 2, ww, hh, 8); hud.stroke(); hud.restore();
      hud.fillStyle = hot ? 'rgba(255,200,87,0.6)' : 'rgba(95,208,197,0.45)';
      for (let j = 0; j < 3; j++) hud.fillRect(cx - ww * 0.28, cy - hh * 0.22 + j * hh * 0.2, ww * 0.56 * k, Math.max(2, h * 0.045));
    }
    if (chipK <= 0) return;
    const cw = tw(label, chipS, 700) + chipS * 1.4, ch = chipS * 1.6, ax = x + aim * (sw + gap) + sw / 2;
    const cxL = clamp(ax - cw / 2, x, x + w - cw), yy = chipY + (1 - chipK) * 24;
    hud.save(); hud.globalAlpha *= clamp(chipK * 1.5);
    hud.strokeStyle = AMBER; hud.lineWidth = 3; hud.beginPath(); hud.moveTo(ax, yy); hud.lineTo(ax, y + h + 6); hud.stroke();
    hud.fillStyle = AMBER; hud.beginPath(); hud.moveTo(ax - 8, y + h + 14); hud.lineTo(ax + 8, y + h + 14); hud.lineTo(ax, y + h + 3); hud.closePath(); hud.fill();
    rrect(cxL, yy, cw, ch, ch / 2); hud.fill(); txt(label, cxL + chipS * 0.7, yy + ch / 2 + chipS * 0.36, chipS, 700, NAVY);
    hud.restore();
  }

  const plate = (W, H) => { hud.fillStyle = NAVY; hud.fillRect(0, 0, W, H); const g = hud.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(18,38,58,0.9)'); g.addColorStop(1, 'rgba(18,38,58,0)'); hud.fillStyle = g; hud.fillRect(0, 0, W, H); };

  function cover(W, H, C) {   // a clean plate: opaque navy, nothing of the studio behind it
    plate(W, H);
    const g = hud.createRadialGradient(W / 2, C.y + C.h * 0.55, 20, W / 2, C.y + C.h * 0.55, C.w * 0.8); g.addColorStop(0, 'rgba(255,200,87,0.08)'); g.addColorStop(1, 'rgba(255,200,87,0)'); hud.fillStyle = g; hud.fillRect(0, 0, W, H);
    // line 2 on a solid amber bar in dark type (audience panel, round 2: the contrast comes from the headline on a dark ground)
    let y = C.y + C.headS; COVER.forEach((line, i) => { for (const l of wrap(line, C.headS, 800, C.w)) {
      if (i) { const bw = tw(l, C.headS, 800, 1) + C.headS * 0.7, bh = C.headS * 1.22; y += C.headS * 0.18; hud.fillStyle = AMBER; rrect(W / 2 - bw / 2, y - C.headS * 0.95, bw, bh, 8); hud.fill(); }
      txt(l, W / 2, y, C.headS, 800, i ? NAVY : INK, 'center', -C.headS * 0.01); y += C.headS * 1.12; } });
    const sy = y + C.gap - C.headS * 0.5; slots(C.x, sy, C.w, C.slotH, 7, 1, 'Iberian bid', C.chipS, sy + C.slotH + 26);
    // no second wordmark: the top bar already names PrompTugal.news (creative director, 30 Nov, cover rule 6)
    // the grid crops the top bar away, so the tile carries its own small label (audience panel, 30 Nov)
    txt('PrompTugal.news · synthetic presenter · voice made by AI', W / 2, sy + C.slotH + 26 + C.chipS * 2.6, Math.round(C.chipS * 0.62), 600, SOFT, 'center');
  }

  function ident(t, W, H, P) {
    const k = outBack(prog(t, T_MARK[0], T_MARK[1])), e = ease(prog(t, T_SETTLE[0], T_SETTLE[1]));
    const sa = (1 - e) * clamp(k * 1.4), sg = hud.createRadialGradient(W / 2, P.markY, 10, W / 2, P.markY, Math.max(W, 600) * 0.55);
    sg.addColorStop(0, `rgba(5,10,17,${0.78 * sa})`); sg.addColorStop(1, 'rgba(5,10,17,0)'); hud.fillStyle = sg; hud.fillRect(0, 0, W, H);
    const big = P.markS, size = lerp(big, P.bugS, e), mw = L.markW(big) * size / big;
    const x = lerp(W / 2 - mw / 2, P.m, e), y = lerp(P.markY, P.bugY, e) + (1 - k) * 40;
    hud.save(); hud.globalAlpha = clamp(k * 1.4); L.mark(x, y, size); hud.restore();
    const rw = mw * sstep(prog(t, T_MARK[0] + 0.3, T_MARK[1] + 0.3)) * (1 - e); hud.fillStyle = AMBER; hud.fillRect(W / 2 - rw / 2, P.markY + 22, rw, 5);
    const la = sstep(prog(t, T_LINE, T_LINE + 0.4)) * (1 - sstep(prog(t, T_SETTLE[0] - 0.15, T_SETTLE[0] + 0.15)));
    hud.globalAlpha = la; txt('The latest · Monday 30 November 2026', W / 2, P.markY + 30 + P.lineS * 1.35 + (1 - la) * 12, P.lineS, 400, INK, 'center'); hud.globalAlpha = 1;
  }

  // full-frame cutaway 1: the stakes. C: the cutaway's box (x, w, head baseline, sizes), its own clock from T_S.
  function stakes(t, W, H, C) {
    plate(W, H); const u = t - T_S, x = C.x, w = C.w;
    hud.globalAlpha = sstep(u / 0.3); let y = C.headY;
    for (const l of wrap(STAKES.head, C.headS, 800, w)) { txt(l, x, y, C.headS, 800, INK); y += C.headS * 1.15; }
    hud.globalAlpha = 1; y += C.g[0] - C.headS * 1.15;
    // the seven appear while he says "up to seven"; the Iberian bid rises to aim at one while he says "Iberian bid"
    const sy = y; slots(x, sy, w, C.slotH, clamp((u - 0.2) / 0.16, 0, 7), sstep(prog(t, 10.3, 10.8)), STAKES.bid, C.chipS, sy + C.slotH + C.g[1]);
    y = sy + C.slotH + C.g[1] + C.chipS * 1.6 + C.g[2];
    hud.globalAlpha = sstep(prog(t, 12.4, 12.8)); const ml = wrap(STAKES.money, C.bodyS, 700, w - 22), y0 = y;
    for (const l of ml) { y += C.bodyS * 1.25; txt(l, x + 22, y, C.bodyS, 700, INK); }
    hud.fillStyle = AMBER; hud.fillRect(x, y0 + C.bodyS * 0.3, 6, y - y0);
    y += C.g[3];
    // "Not confirmed" carries the same weight as the figures (journalist, 29 Nov); the other caveat stays a note
    for (const [s, tA, big] of [[STAKES.c1, 13.1, false], [STAKES.c2, 13.5, true]]) {
      hud.globalAlpha = sstep(prog(t, tA, tA + 0.4)); const fs = big ? C.bodyS : C.noteS, fw = big ? 700 : 400, fc = big ? INK : SOFT;
      wrap(s, fs, fw, w - 22).forEach((l, i) => { y += fs * 1.3; if (!i) { hud.strokeStyle = fc; hud.lineWidth = 2.5; hud.beginPath(); hud.arc(x + 7, y - fs * 0.35, 6, 0, Math.PI * 2); hud.stroke(); } txt(l, x + 22, y, fs, fw, fc); });
    }
    hud.globalAlpha = 1; sources(W, H, C, sstep(u / 0.4));
  }

  // full-frame cutaway 2: the timeline, across the full width, three points
  function timeline(t, W, H, C) {
    plate(W, H); const u = t - T_T, x = C.x, w = C.w;
    hud.globalAlpha = sstep(u / 0.3); let y = C.headY;
    for (const l of wrap('EuroHPC, the EU’s supercomputing body', C.headS, 800, w)) { txt(l, x, y, C.headS, 800, INK); y += C.headS * 1.15; }
    hud.globalAlpha = 1;
    const ly = C.lineY, x0 = x + 24, x2 = x + w - 24, x1 = lerp(x0, x2, 0.3), r = C.dot;
    const f1 = ease(prog(u, 0.45, 1.0)), f2 = ease(prog(u, 1.0, 2.0));
    hud.fillStyle = 'rgba(244,241,232,0.14)'; hud.fillRect(x0, ly - 3, x2 - x0, 6);
    hud.fillStyle = AMBER; hud.fillRect(x0, ly - 4, (x1 - x0) * f1, 8);
    // still waiting: the dashed part crawls towards the decision, which does not arrive inside the scene
    if (f2 > 0) { hud.save(); hud.strokeStyle = TEAL; hud.lineWidth = 6; hud.setLineDash([16, 12]); hud.lineDashOffset = -t * 16; hud.beginPath(); hud.moveTo(x1, ly); hud.lineTo(lerp(x1, x2 - r, f2), ly); hud.stroke(); hud.restore(); }
    const s0 = outBack(prog(u, 0.3, 0.6)), s1 = outBack(prog(u, 0.9, 1.2)), s2 = outBack(prog(u, 1.8, 2.1));
    if (s0 > 0) { hud.beginPath(); hud.arc(x0, ly, r * s0, 0, Math.PI * 2); hud.fillStyle = AMBER; hud.fill(); }
    if (s1 > 0) { hud.fillStyle = INK; hud.fillRect(x1 - 2, ly - r * 2 * s1, 4, r * 4 * s1); }
    if (s2 > 0) {   // the open ring pulses once before the picture goes back to the desk
      const pu = prog(t, 17.9, 18.6), b = Math.sin(Math.PI * pu);
      hud.beginPath(); hud.arc(x2, ly, r * s2 * (1 + 0.3 * b), 0, Math.PI * 2); hud.fillStyle = NAVY; hud.fill(); hud.strokeStyle = TEAL; hud.lineWidth = 5; hud.stroke();
      if (pu > 0 && pu < 1) { hud.save(); hud.globalAlpha = 1 - pu; hud.lineWidth = 3; hud.beginPath(); hud.arc(x2, ly, r + r * 3 * pu, 0, Math.PI * 2); hud.stroke(); hud.restore(); }
    }
    hud.globalAlpha = clamp(s0); txt('Call closed: 12 November', x0 - r, ly - r - 20, C.bodyS, 700, AMBER);
    hud.globalAlpha = clamp(s1); txt('30 Nov', x1, ly + r * 2 + 12 + C.bodyS, C.bodyS, 700, INK, 'center');
    hud.globalAlpha = clamp(s2); txt('Selection expected: early 2027', x2 + r, C.selBelow ? ly + r * 2 + 12 + C.bodyS * 2.6 : ly - r - 20, C.bodyS, 700, TEAL, 'right');
    hud.globalAlpha = 1; sources(W, H, C, 1);
  }

  function sources(W, H, C, a) {
    hud.save(); hud.globalAlpha = a; const ls = wrap(SOURCES, C.srcS, 400, C.w); let y = C.srcY - (ls.length - 1) * C.srcS * 1.3;
    hud.fillStyle = 'rgba(244,241,232,0.18)'; hud.fillRect(C.x, y - C.srcS - 14, C.w, 1.5);
    for (const l of ls) { txt(l, C.x, y, C.srcS, 400, SOFT); y += C.srcS * 1.3; }
    hud.restore();
  }

  const LAYOUT = {
    land: { ...LAYER.land, markS: 92, markY: 330, lineS: 30,
      cover: { x: 352, y: 150, w: 576, h: 420, headS: 52, slotH: 107, chipS: 30, gap: 30, markS: 30 },
      cut: { x: 64, w: 1152, headY: 182, headS: 32, slotH: 116, chipS: 28, bodyS: 28, noteS: 26, srcS: 26, srcY: 596, g: [24, 22, 16, 10], lineY: 380, dot: 14, selBelow: false } },
    port: { ...LAYER.port, markS: 70, markY: 820, lineS: 28,
      cover: { x: 48, y: 300, w: 624, h: 680, headS: 56, slotH: 200, chipS: 34, gap: 70, markS: 34 },
      cut: { x: 32, w: 656, headY: 300, headS: 32, slotH: 230, chipS: 28, bodyS: 28, noteS: 26, srcY: 1050, srcS: 26, g: [34, 30, 34, 20], lineY: 600, dot: 16, selBelow: true } },
  };

  const shot = (S, A, B, k) => ({ pos: L3(S[A][0], S[B][0], k), look: L3(S[A][1], S[B][1], k), fov: lerp(S[A][2], S[B][2], k) });
  const coldShot = (t, S) => shot(S, 'cold0', 'cold1', sstep(prog(t, T_COVER, W_DESK[1])));
  const deskShot = (t, S) => t < W_STAKES[1] ? shot(S, 'a0', 'a1', ease(prog(t, 2.75, W_STAKES[1]))) : shot(S, 'e0', 'e1', ease(prog(t, W_BACK[0], SECONDS)));

  function render(t0, w, h) {
    let t = reduced ? 18.4 : clamp(t0, 0, SECONDS);
    const cov = t <= T_COVER; t = Math.max(t, T_COVER);   // the cover is held still: nothing moves before 0.5 s
    const portrait = h > w, o = portrait ? 'port' : 'land', P = LAYOUT[o], S = SHOTS[o], WL = WALL[o], director = directors[o];
    stage.setSize(w, h);
    if (hudCv.width !== w || hudCv.height !== h) { hudCv.width = w; hudCv.height = h; }
    const on = lerp(0.18, 1, sstep(prog(t, T_LIGHTS[0], T_LIGHTS[1]))); uOn.value = on;
    for (const l of lights) l.o.intensity = l.base * lerp(0.35, 1, on);
    for (const m of pillars) m.opacity = 0.15 + 0.7 * on;
    screenMat.color.setScalar(t < T_SCREEN ? 0 : t < T_SCREEN + 0.07 ? 0.7 : t < T_SCREEN + 0.13 ? 0.2 : 1);   // dark until it switches on
    pageTex.offset.set(0, 1 - VIS - (lerp(0, 150, ease(prog(t, 3.0, 6.9))) + lerp(0, 470, ease(prog(t, W_BACK[0], SECONDS)))) / PH);
    vwall.position.set(...WL.pos); vwall.rotation.set(0, WL.rotY, 0);
    floorMat.uniforms.uWall.value.set(WL.pos[0], WL.pos[2]);

    // which picture is up: cover, ident, desk, stakes, timeline; and the wipes between them
    const cut = t >= W_STAKES[1] && t <= W_BACK[0];   // a full-frame cutaway covers the studio
    const f = director.frame(t);
    const wD = t > W_DESK[0] && t < W_DESK[1], kD = prog(t, W_DESK[0], W_DESK[1]);
    if (cov || cut) { renderer.setClearColor(NAVY, 1); renderer.clear(); }
    else if (wD) {
      const sx = L.wipeSplit(kD, w);
      renderer.setScissorTest(true);
      stage.setCamera(deskShot(t, S)); renderer.setScissor(0, 0, sx, h); stage.render(f.poses, f.springs, t);
      stage.setCamera(coldShot(t, S)); renderer.setScissor(sx, 0, w - sx, h); stage.render(f.poses, f.springs, t);
      renderer.setScissorTest(false);
    } else { stage.setCamera(t < W_DESK[0] ? coldShot(t, S) : deskShot(t, S)); stage.render(f.poses, f.springs, t); }

    // ---- HUD ----
    hud.setTransform(1, 0, 0, 1, 0, 0); hud.clearRect(0, 0, w, h); hud.textBaseline = 'alphabetic'; hud.globalAlpha = 1;
    const desk = () => L.lowerThird(ease(prog(t, t < W_STAKES[0] ? T_LOWER : W_BACK[1], (t < W_STAKES[0] ? T_LOWER : W_BACK[1]) + 0.3)), w, h, P, ...STRAP);
    const pics = { cover: () => cover(w, h, P.cover), ident: () => ident(t, w, h, P), desk, stakes: () => stakes(t, w, h, P.cut), timeline: () => timeline(t, w, h, P.cut) };
    const WIPES = [[W_COVER, 'ident', 'cover'], [W_DESK, 'desk', 'ident'], [W_STAKES, 'stakes', 'desk'], [W_TL, 'timeline', 'stakes'], [W_BACK, 'desk', 'timeline']];
    const wipe = WIPES.find(([r]) => t > r[0] && t < r[1]);
    if (cov) pics.cover();
    else if (wipe) {
      const k = prog(t, wipe[0][0], wipe[0][1]), sx = L.wipeSplit(k, w);
      hud.save(); hud.beginPath(); hud.rect(sx, 0, w, h); hud.clip(); pics[wipe[2]](); hud.restore();
      hud.save(); hud.beginPath(); hud.rect(0, 0, sx, h); hud.clip(); pics[wipe[1]](); hud.restore();
      L.wipeBar(k, w, h);
    } else pics[t < W_DESK[0] ? 'ident' : t < W_STAKES[0] ? 'desk' : t < W_TL[0] ? 'stakes' : t < W_BACK[0] ? 'timeline' : 'desk']();
    // the layer stays on top of every picture and every wipe
    L.persistent(w, h, P, !(t > (W_COVER[0] + W_COVER[1]) / 2 && t < T_SETTLE[1]));
    if (t < (W_DESK[0] + W_DESK[1]) / 2) L.ticker(t - T_COVER, w, h, TICK_OPEN, P); else L.ticker(t - W_DESK[0], w, h, TICK_DESK, P);
    hudTex.needsUpdate = true;
    renderer.autoClear = false; renderer.render(hudScene, hudCam); renderer.autoClear = true;
  }

  function dispose() { for (const d of disposables) d.dispose(); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); renderer.dispose(); }
  return { render, dispose };
}
