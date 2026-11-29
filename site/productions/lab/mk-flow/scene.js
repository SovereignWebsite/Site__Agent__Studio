// How one film was made, scene 2: the rules, the pictures and the rounds behind "One string, many fields".
// 0 to 9 s, the rules: three story cards of light arrive above a gate of light. Cards 1 and 2 pass through it, and each
// trails its own public sources (from the film's brief: card 1, Wikipedia and A. Barua (2015); card 2, Wikipedia and
// The Sentinel). Card 3 meets the gate, is turned back and dims: it is sacred and was never drafted, so it is drawn with
// no content at all. Then "subject to suitable sponsorship" locks onto the 2027 workshop chip.
// 9 to 17 s, the pictures: three agent lights write lines of code, and from the code three real frames of v0.3 assemble.
// 17 to 27 s, the rounds: the real 30 review frames of v0.1 make a wall; notes fly in from three reviewer lights; the wall
// turns to v0.2, then v0.3 (their real frames), each note turning green as its frame is redone; then the cell signs off.
// Laid out in pixels under an orthographic camera, one layout per orientation; words are drawn on one canvas layer.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0. By c.productions.
import { DATA } from '../mk-data/data.js';

export const meta = {
  id: 'mk-flow',
  title: 'How one film was made: rules, pictures, rounds',
  beat: 'Only public sources pass the gate and the sacred card stays out; three agent lights draw every frame in code; then thirty frames per version go round the reviewers, three times in one afternoon, until the cell signs off.',
  seconds: 27,
  sources: [
    { title: "The cell's reviews (film/v0.1/reviews)", url: 'https://github.com/SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage/tree/dev/film' },
    { title: 'The brief of the film', url: 'https://github.com/SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage/blob/dev/film/brief.md' },
  ],
};

const FONT = '"SSC Inter", Inter, system-ui, sans-serif';
const C = { paper: '#f3ead8', second: '#c3c9d6', amber: '#f2b45a', silver: '#c9d3d9', green: '#b9d9a8', dim: '#7d8499' };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const V = { amber: hex(C.amber), silver: hex(C.silver), green: hex(C.green), paper: hex(C.paper), base: hex('#12142e'), dim: hex('#8a90a8') };

// The words, exactly, in one place.
const W = {
  rules: 'Public sources only',
  cards: ['card 1', 'card 2', 'card 3'],
  srcs: [['Wikipedia', 'A. Barua (2015)'], ['Wikipedia', 'The Sentinel']], // from the brief: card 1 and card 2
  card3: ['sacred,', 'adviser approval needed:', 'not drafted'],
  chip: '2027 workshop',
  spons: 'subject to suitable sponsorship',
  pics: ['Every frame', 'drawn in code'],
  tokens: ['create()', 'render(t)', 'dispose()'], // the three functions of the studio's scene contract
  tags: ['light', 'line', 'land', 'water'],
  rounds: 'The rounds',
  reviewers: ['design.c', 'critic', 'viewers'],
  signed: ['v0.3: signed off', 'by the cell'],
};
const VERS = DATA.versions.map((v) => ({ v: v.v, dur: `${v.seconds} s` }));
// The notes per round, counted from the cell's record. Round 1 (on v0.1): design.c 12 (DATA.versions, v0.2's "12 design
// notes"); critic 10, one per scene in film/v0.1/reviews/critic.md; viewers 3, their three changes in film/v0.1/reviews/viewers.md.
// Round 2 (on v0.2): design.c 5 (DATA.versions, v0.3's "5 design notes"); critic 4 (c.maestro's critic: the AI label, caption
// breaks, the credits' Sources line, two fact points); viewers 0, as there was no viewers round on v0.2.
const NOTES = [{ 'design.c': 12, critic: 10, viewers: 3 }, { 'design.c': 5, critic: 4, viewers: 0 }];
const SCN = ['01-thumb', '02-cover', '03-night', '04-string', '05-troupe', '06-river', '07-sowing', '08-workshop', '09-involved', '10-credits'];
const PICS = ['03-night-2', '04-string-3', '07-sowing-3'];

// Layouts in design pixels. Portrait: words from 8% to 68%, nothing lit below 68%. Landscape: nothing below 80%.
const LAY = {
  port: { W: 720, H: 1280, cy: 0.47, dark: 0.68, hor: 0.665, tpx: 52,
    title: [[360, 150]], gate: { y: 510, x0: 40, x1: 680 }, card: { w: 180, h: 112 },
    up: [[130, 380], [360, 380], [590, 380]], down: [[190, 640], [530, 640]],
    tags: [[[190, 730], [190, 782]], [[530, 730], [530, 782]]],
    rest3: [130, 380], lab3: { x: 244, y: [338, 382, 426] },
    chip: [360, 228], spons: [[360, 282]],
    pics: [[360, 150], [360, 208]], cols: [125, 360, 595], tok: 362, rest: 404, fr: { w: 186, h: 330, y: 618 },
    tags2: [[150, 826], [290, 826], [430, 826], [580, 826]],
    rounds: [360, 150, 'center'], signed: [[360, 150], [360, 208]], spx: 50,
    rev: { x: [140, 360, 580], y: 356, lab: 302 },
    wall: { x0: 30, y0: 420, w: 60.6, h: 108, gap: 6 },
    ctr: { x: 360, y: 796, dy: 842 } },
  land: { W: 1280, H: 720, cy: 0.46, dark: 0.8, hor: 0.835, tpx: 52,
    title: [[640, 92]], gate: { y: 318, x0: 150, x1: 1130 }, card: { w: 180, h: 104 },
    up: [[380, 212], [640, 212], [900, 212]], down: [[470, 402], [800, 402]],
    tags: [[[470, 484], [470, 530]], [[800, 484], [800, 530]]],
    rest3: [180, 212], lab3: { x: 290, y: [168, 212, 256] },
    chip: [1090, 402], spons: [[1090, 458], [1090, 502]],
    pics: [[640, 92]], cols: [440, 640, 840], tok: 160, rest: 186, fr: { w: 190, h: 338, y: 376 },
    tags2: [[1080, 250], [1080, 310], [1080, 370], [1080, 430]],
    rounds: [80, 92, 'left'], signed: [[80, 92]], spx: 46,
    rev: { x: [1000, 1000, 1000], y: [250, 360, 470], lab: 1030 },
    wall: { x0: 80, y0: 168, w: 72, h: 128, gap: 6 },
    ctr: { x: 1050, y: 92, dy: 140 } },
};

// When things happen (seconds from the scene's start).
const T = { drop: [[2.0, 3.0], [2.6, 3.6]], c3: { go: 3.8, hit: 4.4, rest: [4.9, 5.9] }, chip: 6.1, lock: [6.4, 7.3], out1: [8.4, 9.0],
  write: 9.9, wstep: 1.0, wdur: 1.2, img: 1.1, idur: 1.4, tags: [13.9, 14.5, 15.1, 15.7], out2: [16.4, 17.0],
  wall: 17.0, round: [[18.0, 20.3], [21.9, 23.3]], flip: [20.5, 23.5], sign: 25.0 };

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const win = (t, a, b, fi = 0.6, fo = 0.5) => Math.min(ss(a, a + fi, t), 1 - ss(b - fo, b, t));
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const BLEND = (THREE) => ({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor });
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const NROW = 18;

export async function create({ canvas, THREE, reduced }) {
  try { await Promise.all([400, 600].map(async (wt) => { const f = new FontFace('SSC Inter', `url(${new URL(`../newsreel-desk/fonts/inter-latin-${wt}.woff2`, import.meta.url)}) format("woff2")`, { weight: String(wt) }); await f.load(); document.fonts.add(f); })); } catch (e) { /* system sans */ }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x12142e, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 720, 0, -1280, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const unit = keep(new THREE.PlaneGeometry(1, 1));
  const rnd = prng(29112026);

  // ---- the real review frames of the film: 30 per version ----
  const loader = new THREE.TextureLoader(), TX = {};
  await Promise.all(VERS.flatMap(({ v }) => SCN.flatMap((s) => [1, 2, 3].map(async (k) => {
    try { const t = await loader.loadAsync(new URL(`../../ssc-folk-heritage/${v}/review-frames/${s}-${k}.jpg`, import.meta.url).href);
      t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; keep(t); TX[`${v}/${s}-${k}`] = t; } catch (e) { TX[`${v}/${s}-${k}`] = null; }
  }))));
  const blank = keep(new THREE.DataTexture(new Uint8Array([18, 20, 46, 255]), 1, 1)); blank.needsUpdate = true;
  const tx = (v, name) => TX[`${v}/${name}`] || blank;

  // ---- the backdrop: night indigo, a soft pool of light where the action is, darker under the caption band ----
  const bgU = { uRes: { value: new THREE.Vector2(720, 1280) }, uCy: { value: 0.42 }, uDark: { value: 0.68 }, uWarm: { value: 0.0 }, uHor: { value: 851 }, uT: { value: 0 } };
  const bg = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes; uniform float uCy, uDark, uWarm, uHor, uT;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
      void main(){ vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), p = px / uRes; float asp = uRes.x / uRes.y;
        vec3 base = vec3(0.071, 0.078, 0.180);
        vec2 q = (p - vec2(0.5, uCy)) * vec2(asp, 1.0) / max(asp, 1.0);
        float pool = exp(-dot(q, q) * 5.0);
        vec3 col = base * (0.72 + 0.55 * pool) + vec3(0.949, 0.706, 0.353) * pool * 0.022 * (1.0 + uWarm);
        float s = min(uRes.x, uRes.y) / 720.0, g = 36.0 * s; vec2 f = abs(fract(px / g) - 0.5) * g;
        float dots = smoothstep(1.4 * s, 0.4 * s, length(f)) * pool;
        col += vec3(0.79, 0.83, 0.85) * dots * 0.035;
        // faint stars above the horizon
        vec2 sc = floor(px / (26.0 * s)), so = vec2(h21(sc + 1.3), h21(sc + 7.7));
        float sh = h21(sc), sd = length(px - (sc + 0.2 + 0.6 * so) * 26.0 * s);
        float star = step(sh, 0.07) * smoothstep(1.3 * s, 0.2 * s, sd) * (0.35 + 0.65 * h21(sc + 4.4)) * (0.75 + 0.25 * sin(uT * (1.0 + 2.0 * so.x) + sh * 60.0));
        star *= smoothstep(uHor, uHor - 60.0 * s, px.y) * (1.0 - 0.75 * pool);
        col += vec3(0.85, 0.87, 0.92) * star * 0.32;
        col += vec3(0.949, 0.706, 0.353) * exp(-pow((px.y - uHor) / (14.0 * s), 2.0)) * 0.035;
        // the ground: a quiet river plain in perspective (fields, a silver river), as in the film's own frame
        float dy = px.y - uHor;
        if (dy > 0.0) {
          float F = uRes.y * 0.42, z0 = F / dy, wx = (px.x - uRes.x * 0.5) * z0 / F, z = z0 + uT * 0.05;
          float row = floor(z / 0.46), rh = h21(vec2(row, 3.1)), pw = 0.55 + 0.8 * rh;
          vec2 gg = vec2(wx / pw + rh * 7.0, z / 0.46), id = floor(gg), ff = fract(gg); float hs = h21(id);
          vec3 green = mix(vec3(0.20, 0.33, 0.22), vec3(0.42, 0.55, 0.38), hs * hs) * (0.6 + 0.3 * h21(id + 5.0));
          float ori = step(0.7, h21(id + 3.0)), rows = mix(sin(wx * 38.0), sin(z * 30.0), ori) * 0.5 + 0.5, rfw = mix(fwidth(wx * 38.0), fwidth(z * 30.0), ori);
          green *= 0.86 + 0.22 * mix(rows, 0.5, clamp(rfw * 0.7, 0.0, 1.0));
          vec2 e = min(ff, 1.0 - ff), bw = vec2(fwidth(gg.x), fwidth(gg.y));
          float bund = max(smoothstep(bw.x * 1.2 + 0.01, 0.01, e.x), smoothstep(bw.y * 1.2 + 0.015, 0.015, e.y));
          green = mix(green, vec3(0.05, 0.07, 0.09), bund * 0.45 * (1.0 - clamp((bw.x + bw.y) * 1.6, 0.0, 1.0)));
          float rx = 0.55 * sin(0.33 * z + 1.25) + 0.16 * sin(0.95 * z + 0.4) - 0.05, rw = 0.22 + 0.08 * sin(0.47 * z + 2.0) + (vn(vec2(z * 1.7, 3.0)) - 0.5) * 0.05;
          float dr = abs(wx - rx) - rw, aw = fwidth(dr) * 1.2 + 1e-4, water = smoothstep(aw, -aw, dr);
          float fd = clamp(fwidth(z * 16.0) * 0.8, 0.0, 1.0), streak = mix(pow(vn(vec2(wx * 2.6 + 1.7, z * 16.0 - uT * 1.1)), 3.0) * 0.8, 0.15, fd);
          vec3 silver = vec3(0.788, 0.827, 0.851) * (0.36 + 0.3 * streak + 0.1 * vn(vec2(wx * 1.2, z * 1.4)));
          vec3 ground = mix(green, silver, water);
          float haze = 1.0 - exp(-z * 0.09);
          ground = mix(ground, base * 1.3, haze);
          ground *= 0.42;
          col = mix(col, ground, smoothstep(0.0, 2.0, dy));
        }
        col *= mix(1.0, 0.8, smoothstep(uDark - 0.06, uDark + 0.02, p.y));
        col *= 1.0 - 0.3 * smoothstep(0.45, 1.0, length((p - 0.5) * vec2(asp, 1.0) / max(asp, 1.0) * 1.6));
        col += (h21(px + 0.37) - 0.5) * 2.0 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // ---- rectangles: story cards of light, and frames of the film (with code writing and assembly) ----
  const RECT_FS = `precision highp float; varying vec2 vUv;
    uniform vec2 uSize; uniform float uPad, uRad, uOp, uDim, uEdgeI, uGlowW, uFillA, uLines, uScan, uCode, uImg, uWhich, uHasTex, uFlash;
    uniform vec3 uEdge, uFill; uniform sampler2D uA, uB;
    uniform float uInd[${NROW}]; uniform float uLen[${NROW}]; uniform float uLen2[${NROW}];
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float sdBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
    void main(){
      vec2 full = uSize + 2.0 * uPad, p = (vUv - 0.5) * full;
      float d = sdBox(p, uSize * 0.5, uRad), inside = smoothstep(0.8, -0.8, d);
      vec2 iu = p / uSize + 0.5;
      vec3 col = uFill; float a = uFillA * inside, ap = 0.0; vec3 add = vec3(0.0);
      if (uHasTex > 0.5) {
        vec2 bc = floor(vec2(iu.x * 6.0, (1.0 - iu.y) * 10.0)); float hb = h21(bc + 3.7), ph = uImg * 1.7 - 0.55 * hb - 0.05 * bc.y;
        ap = smoothstep(0.0, 0.14, ph) * inside;
        vec3 img = mix(texture2D(uA, iu).rgb, texture2D(uB, iu).rgb, uWhich);
        col = mix(uFill, img, ap); a = max(a, ap);
        add += uEdge * exp(-pow((ph - 0.07) / 0.05, 2.0)) * 0.5 * inside * step(0.001, uImg) * (1.0 - step(0.999, uImg));
      }
      if (uCode > 0.0) {
        float ry = (1.0 - iu.y) * ${NROW.toFixed(1)}, r = floor(ry), fy = fract(ry); int ri = int(r);
        float ind = 0.0, len = 0.0, len2 = 0.0;
        for (int i = 0; i < ${NROW}; i++) { if (i == ri) { ind = uInd[i]; len = uLen[i]; len2 = uLen2[i]; } }
        float wr = uCode * ${NROW.toFixed(1)}, done = r < floor(wr) ? 1.0 : (r == floor(wr) ? fract(wr) : 0.0);
        float tot = len + (len2 > 0.0 ? len2 + 0.05 : 0.0), xe = ind + tot * done, x = iu.x;
        float band = smoothstep(0.24, 0.14, abs(fy - 0.5));
        float b1 = step(ind, x) * step(x, ind + len), b2 = len2 > 0.0 ? step(ind + len + 0.05, x) * step(x, ind + len + 0.05 + len2) : 0.0;
        float bar = band * (b1 + b2 * 0.7) * step(x, xe) * inside * step(r, ${(NROW - 1).toFixed(1)});
        float keepB = 1.0 - 0.92 * ap;
        add += uEdge * bar * keepB * (b2 > 0.5 ? 0.75 : 1.1);
        a = max(a, bar * keepB * 0.9);
      }
      if (uLines > 0.0) {
        float l = 0.0;
        for (int i = 0; i < 3; i++) { float fi = float(i), yy = 0.40 - fi * 0.13, ln = 0.72 - 0.16 * mod(fi * 1.7, 1.0) - 0.1 * fi;
          l += smoothstep(0.035, 0.015, abs(iu.y - yy)) * step(0.13, iu.x) * step(iu.x, 0.13 + ln); }
        add += uEdge * l * 0.45 * uLines * inside;
      }
      if (uScan >= 0.0) { float s = exp(-pow((iu.y - uScan) * uSize.y / 4.0, 2.0)) * inside; add += uEdge * s * 1.3; }
      float glow = (exp(-max(d, 0.0) / uGlowW) * 0.55 * step(0.0, d) + smoothstep(1.6, 0.0, abs(d))) * uEdgeI;
      add += uEdge * glow + vec3(1.0) * smoothstep(1.2, 0.0, abs(d)) * uEdgeI * 0.25 + uEdge * uFlash * inside * 0.25;
      gl_FragColor = vec4((col * a + add) * uDim * uOp, a * uOp);
    }`;
  const rect = () => {
    const u = { uSize: { value: new THREE.Vector2(100, 100) }, uPad: { value: 24 }, uRad: { value: 10 }, uOp: { value: 1 }, uDim: { value: 1 }, uEdgeI: { value: 1 }, uGlowW: { value: 7 },
      uFillA: { value: 0.85 }, uLines: { value: 0 }, uScan: { value: -1 }, uCode: { value: 0 }, uImg: { value: 0 }, uWhich: { value: 0 }, uHasTex: { value: 0 }, uFlash: { value: 0 },
      uEdge: { value: new THREE.Vector3(...V.amber) }, uFill: { value: new THREE.Vector3(0.09, 0.10, 0.22) }, uA: { value: blank }, uB: { value: blank },
      uInd: { value: new Float32Array(NROW) }, uLen: { value: new Float32Array(NROW) }, uLen2: { value: new Float32Array(NROW) } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: RECT_FS, ...BLEND(THREE) })));
    m.frustumCulled = false; m.renderOrder = 3; m.visible = false; scene.add(m); return { m, u };
  };
  const placeRect = (r, cx, cy, w, h, sx = 1) => { const pad = r.u.uPad.value; r.m.visible = true; r.m.position.set(cx, -cy, 0); r.m.scale.set((w + 2 * pad) * sx, h + 2 * pad, 1); r.u.uSize.value.set(w, h); };
  const cards = [0, 1, 2].map(rect), pics = [0, 1, 2].map(rect), wall = Array.from({ length: 30 }, rect);
  pics.forEach((r, c) => { const pr = prng(7 + c * 31); for (let i = 0; i < NROW; i++) { const ind = 0.06 + 0.08 * Math.floor(pr() * 4); r.u.uInd.value[i] = ind;
    r.u.uLen.value[i] = i % 6 === 5 ? 0 : 0.12 + pr() * Math.max(0.1, 0.6 - ind); r.u.uLen2.value[i] = pr() < 0.45 && r.u.uLen.value[i] > 0 ? 0.08 + pr() * 0.18 : 0; } });
  const rowEnd = (r, i) => r.u.uInd.value[i] + r.u.uLen.value[i] + (r.u.uLen2.value[i] > 0 ? r.u.uLen2.value[i] + 0.05 : 0);

  // ---- bars: soft lines of light between two points ----
  const BAR_FS = `precision highp float; varying vec2 vUv; uniform float uL, uW, uCore, uI; uniform vec3 uCol;
    void main(){ vec2 p = (vUv - 0.5) * vec2(uL + 2.0 * uW, 2.0 * uW); float dx = max(abs(p.x) - uL * 0.5, 0.0), d = length(vec2(dx, p.y));
      float c = smoothstep(uCore + 0.8, uCore - 0.6, d), s = uW * 0.3, g = exp(-d * d / (2.0 * s * s)) * 0.55 + exp(-d / (uW * 0.3)) * 0.15;
      gl_FragColor = vec4((uCol * (c + g) + vec3(1.0) * c * 0.3) * uI, 0.0); }`;
  const bars = Array.from({ length: 24 }, () => { const u = { uL: { value: 10 }, uW: { value: 20 }, uCore: { value: 1.5 }, uI: { value: 1 }, uCol: { value: new THREE.Vector3(...V.amber) } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: BAR_FS, ...BLEND(THREE) }))); m.frustumCulled = false; m.renderOrder = 5; scene.add(m); return { m, u }; });
  let nb = 0;
  const bar = (x0, y0, x1, y1, wd, core, col, I) => { if (I <= 0.003 || nb >= bars.length) return; const b = bars[nb++], L = Math.hypot(x1 - x0, y1 - y0);
    b.m.visible = true; b.m.position.set((x0 + x1) / 2, -(y0 + y1) / 2, 0); b.m.rotation.z = Math.atan2(-(y1 - y0), x1 - x0); b.m.scale.set(L + 2 * wd, 2 * wd, 1);
    b.u.uL.value = L; b.u.uW.value = wd; b.u.uCore.value = core; b.u.uI.value = I; b.u.uCol.value.set(...col); };

  // ---- points: agents, reviewers, notes in flight, sparks ----
  const NP = 220, pPos = new Float32Array(NP * 3), pSize = new Float32Array(NP), pCol = new Float32Array(NP * 3), pI = new Float32Array(NP), pCore = new Float32Array(NP);
  const pGeo = keep(new THREE.BufferGeometry());
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1)); pGeo.setAttribute('aCol', new THREE.BufferAttribute(pCol, 3));
  pGeo.setAttribute('aI', new THREE.BufferAttribute(pI, 1)); pGeo.setAttribute('aCore', new THREE.BufferAttribute(pCore, 1));
  const pts = new THREE.Points(pGeo, keep(new THREE.ShaderMaterial({ ...BLEND(THREE),
    vertexShader: `attribute float aSize, aI, aCore; attribute vec3 aCol; varying vec3 vCol; varying float vI, vSize, vCore;
      void main(){ vCol = aCol; vI = aI; vSize = aSize; vCore = aCore; gl_PointSize = aSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `precision highp float; varying vec3 vCol; varying float vI, vSize, vCore;
      void main(){ vec2 c = gl_PointCoord - 0.5; float r = length(c) * vSize, d = r - vCore;
        float core = smoothstep(0.9, -0.9, d), halo = exp(-max(d, 0.0) / (vCore * 0.9 + 2.5)) * 0.55 + exp(-max(d, 0.0) / (vSize * 0.16)) * 0.2;
        float edge = 1.0 - smoothstep(0.38, 0.5, length(c));
        gl_FragColor = vec4((vCol * (core + halo) + vec3(1.0) * core * 0.45) * vI * edge, 0.0); }` })));
  pts.frustumCulled = false; pts.renderOrder = 6; scene.add(pts);
  let np = 0;
  const pt = (x, y, size, core, col, I) => { if (I <= 0.003 || np >= NP) return; const i = np++; pPos[i * 3] = x; pPos[i * 3 + 1] = -y; pSize[i] = size; pCore[i] = core; pCol[i * 3] = col[0]; pCol[i * 3 + 1] = col[1]; pCol[i * 3 + 2] = col[2]; pI[i] = I; };

  // ---- words: one canvas layer, redrawn each frame ----
  const ov = document.createElement('canvas'), g = ov.getContext('2d'); ov.width = 720; ov.height = 1280;
  let ovTex = null;
  const ovU = { uT: { value: null } };
  const ovMesh = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: ovU, ...BLEND(THREE),
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'precision highp float; varying vec2 vUv; uniform sampler2D uT; void main(){ vec4 c = texture2D(uT, vUv); gl_FragColor = vec4(c.rgb * c.a, c.a); }' })));
  ovMesh.frustumCulled = false; ovMesh.renderOrder = 10; scene.add(ovMesh);
  const makeOv = (w, h) => { if (ovTex && ov.width === w && ov.height === h) return; if (ovTex) ovTex.dispose(); ov.width = w; ov.height = h;
    ovTex = new THREE.CanvasTexture(ov); ovTex.colorSpace = THREE.NoColorSpace; ovTex.minFilter = THREE.LinearFilter; ovTex.generateMipmaps = false; ovU.uT.value = ovTex; };
  const text = (s, x, y, px, wt, col, a, align = 'center', glow = 0) => { if (a <= 0.003) return 0; g.globalAlpha = a; g.font = `${wt} ${px}px ${FONT}`; g.textAlign = align; g.textBaseline = 'middle';
    g.shadowColor = glow ? col : 'rgba(8, 9, 26, 0.9)'; g.shadowBlur = glow || px * 0.35; g.fillStyle = col; g.fillText(s, x, y + px * 0.04); g.shadowBlur = 0; return g.measureText(s).width; };
  const meas = (s, px, wt) => { g.font = `${wt} ${px}px ${FONT}`; return g.measureText(s).width; };
  const pill = (s, x, y, px, col, edge, a, align = 'center') => { if (a <= 0.003) return; const tw = meas(s, px, 600), w = tw + px * 1.1, h = px * 1.6, x0 = align === 'left' ? x : x - w / 2;
    g.globalAlpha = a; g.fillStyle = 'rgba(16, 18, 44, 0.9)'; g.strokeStyle = edge; g.lineWidth = 2.5; g.shadowColor = edge; g.shadowBlur = 10;
    g.beginPath(); g.roundRect(x0, y - h / 2, w, h, h / 2); g.fill(); g.shadowBlur = 0; g.stroke(); text(s, x0 + w / 2, y, px, 600, col, a); };
  const tick = (x, y, s, col, a) => { if (a <= 0.003) return; g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = Math.max(2.5, s * 0.22); g.lineCap = 'round'; g.lineJoin = 'round';
    g.shadowColor = col; g.shadowBlur = s * 0.6; g.beginPath(); g.moveTo(x - s * 0.45, y); g.lineTo(x - s * 0.1, y + s * 0.35); g.lineTo(x + s * 0.5, y - s * 0.4); g.stroke(); g.shadowBlur = 0; };

  // ---- fixed choices, made once ----
  const sparks = Array.from({ length: 24 }, () => ({ dir: rnd() < 0.5 ? -1 : 1, v: 60 + 160 * rnd(), dy: (rnd() - 0.5) * 16, s: 5 + 6 * rnd() }));
  const crossT = (k) => { const [a, b] = T.drop[k]; return a + (b - a) * 0.52; };
  const ROUNDS = NOTES.map((n) => W.reviewers.map((who, k) => [k, n[who]]));
  const notes = [];
  ROUNDS.forEach((rd, ri) => { const list = []; rd.forEach(([who, n]) => { for (let i = 0; i < n; i++) list.push(who); });
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    const [a, b] = T.round[ri], st = (b - a - 0.6) / Math.max(1, list.length);
    list.forEach((who, i) => notes.push({ who, round: ri, tile: Math.floor(rnd() * 30), t0: a + i * st, arc: 40 + 60 * rnd() })); });
  const stack = {}; notes.forEach((n) => { const k = n.round * 100 + n.tile; n.slot = stack[k] = (stack[k] ?? -1) + 1; });
  const flipT = (ri, i) => { const c = i % 10, r = Math.floor(i / 10); return T.flip[ri] + c * 0.075 + r * 0.12; };

  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const t = clamp(time, 0, meta.seconds), o = h >= w ? 'port' : 'land', L = LAY[o], port = o === 'port';
    camera.left = 0; camera.right = L.W; camera.top = 0; camera.bottom = -L.H; camera.updateProjectionMatrix();
    bgU.uRes.value.set(w, h); bgU.uCy.value = L.cy; bgU.uDark.value = L.dark; bgU.uWarm.value = ss(25, 26, t); bgU.uHor.value = L.hor * h; bgU.uT.value = t;
    makeOv(w, h); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(w / L.W, 0, 0, h / L.H, 0, 0);
    for (const r of [...cards, ...pics, ...wall]) r.m.visible = false; for (const b of bars) b.m.visible = false; nb = 0; np = 0;
    const LBL = 36, CW = L.card.w, CH = L.card.h;

    // ======== 0 to 9 s: the rules ========
    const o1 = 1 - ss(T.out1[0], T.out1[1], t);
    if (t < T.out1[1]) {
      text(W.rules, L.title[0][0], L.title[0][1], L.tpx, 600, C.paper, win(t, 0.3, 99) * o1);
      // the gate: grows from the middle
      const G = L.gate, gk = s5((t - 0.2) / 0.9), gm = (G.x0 + G.x1) / 2, half = (G.x1 - G.x0) / 2 * gk;
      const hit = Math.exp(-(((t - T.c3.hit - 0.15) / 0.3) ** 2));
      bar(gm - half, G.y, gm + half, G.y, 26, 1.6, V.amber, 0.8 * o1);
      bar(G.x0, G.y - 26, G.x0, G.y + 26, 18, 1.6, V.amber, 0.9 * ss(0.9, 1.3, t) * o1);
      bar(G.x1, G.y - 26, G.x1, G.y + 26, 18, 1.6, V.amber, 0.9 * ss(0.9, 1.3, t) * o1);
      // cards 1 and 2: arrive, then drop through the gate trailing their sources
      for (let k = 0; k < 2; k++) {
        const arr = s5((t - 0.5 - 0.3 * k) / 0.7), [d0, d1] = T.drop[k], dk = s5((t - d0) / (d1 - d0));
        const start = [L.up[k][0], L.up[k][1] - 50], p = dk > 0 ? L2(L.up[k], L.down[k], dk) : L2(start, L.up[k], arr), op = arr * o1;
        const r = cards[k]; placeRect(r, p[0], p[1], CW, CH); r.u.uOp.value = op; r.u.uLines.value = 1; r.u.uEdge.value.set(...V.amber); r.u.uDim.value = 1;
        const top = p[1] - CH / 2, scan = (G.y - top) / CH; r.u.uScan.value = scan > 0 && scan < 1 ? 1 - scan : -1;
        r.u.uFlash.value = Math.exp(-(((t - crossT(k)) / 0.35) ** 2)); r.u.uEdgeI.value = 0.8 + 0.6 * r.u.uFlash.value;
        text(W.cards[k], p[0], p[1] - CH * 0.24, LBL, 600, C.paper, op);
        // sparks where the card crosses the gate
        const dt = t - crossT(k); if (dt > -0.05 && dt < 1.2) sparks.slice(k * 12, k * 12 + 12).forEach((s) => pt(p[0] + s.dir * (CW * 0.3 + s.v * dt), G.y + s.dy * dt * 3, s.s * 3, s.s * 0.4, V.amber, Math.exp(-dt * 3) * o1));
        // the sources: each leaves the gate after the card and settles under it, joined to it by a thin line
        W.srcs[k].forEach((s, j) => {
          const t0 = d1 - 0.2 + 0.55 * j, sk = s5((t - t0) / 0.5), sp = L2([L.tags[k][j][0], L.tags[k][j][1] - 26], L.tags[k][j], sk), a = ss(t0, t0 + 0.25, t) * o1;
          if (a <= 0) return;
          bar(p[0], p[1] + CH / 2 + 4, sp[0], sp[1] - 26, 9, 0.9, V.silver, 0.45 * a);
          pill(s, sp[0], sp[1], LBL, C.paper, C.silver, a);
        });
      }
      // card 3: arrives, meets the gate, is turned back and dims; it is never drawn with content
      {
        const k = 2, arr = s5((t - 0.5 - 0.3 * k) / 0.7), start = [L.up[k][0], L.up[k][1] - 50], near = G.y - CH / 2 - 20;
        let p = L2(start, L.up[k], arr);
        if (t > T.c3.go) { const a = ss(T.c3.go, T.c3.hit, t), back = s5((t - T.c3.hit) / 0.5); p = [L.up[k][0], lerp(lerp(L.up[k][1], near, a * a), L.up[k][1], back)]; }
        const rk = s5((t - T.c3.rest[0]) / (T.c3.rest[1] - T.c3.rest[0])); if (rk > 0) p = L2(L.up[k], L.rest3, rk);
        const dim = 1 - 0.6 * ss(T.c3.hit, T.c3.hit + 0.9, t), op = arr * o1, r = cards[k];
        placeRect(r, p[0], p[1], CW, CH); r.u.uOp.value = op; r.u.uLines.value = 0; r.u.uScan.value = -1; r.u.uFlash.value = 0;
        r.u.uEdge.value.set(...V.amber.map((v, i) => lerp(v, V.dim[i], ss(T.c3.hit, T.c3.hit + 0.9, t)))); r.u.uDim.value = dim; r.u.uEdgeI.value = 0.9 + 0.8 * hit;
        r.u.uFillA.value = 0.85;
        text(W.cards[k], p[0], p[1], LBL, 600, C.second, op * lerp(1, 0.75, 1 - dim));
        // the gate refuses: a short bright stop on the gate under the card
        if (hit > 0.01) { bar(p[0] - 70, G.y, p[0] + 70, G.y, 26, 2.2, V.amber, 1.4 * hit * o1); pt(p[0], G.y, 60, 4, V.amber, 1.2 * hit * o1); }
        const la = ss(5.4, 6.0, t) * o1, lx = L.lab3.x;
        text(W.card3[0], lx, L.lab3.y[0], LBL, 600, C.paper, la, 'left');
        text(W.card3[1], lx, L.lab3.y[1], LBL, 400, C.second, ss(5.6, 6.2, t) * o1, 'left');
        text(W.card3[2], lx, L.lab3.y[2], LBL, 600, C.amber, ss(5.8, 6.4, t) * o1, 'left');
      }
      // "subject to suitable sponsorship" locks onto the 2027 workshop chip
      {
        const ca = ss(T.chip, T.chip + 0.5, t) * o1, [l0, l1] = T.lock, lk = s5((t - l0) / (l1 - l0)), lockF = Math.exp(-(((t - l1 - 0.1) / 0.3) ** 2));
        pill(W.chip, L.chip[0], L.chip[1], LBL, C.paper, C.amber, ca);
        if (ca > 0) pt(L.chip[0], L.chip[1], 160, 10, V.amber, 0.5 * lockF * o1);
        const lines = port ? [W.spons] : ['subject to suitable', 'sponsorship'];
        lines.forEach((s, i) => { const [x, y] = L.spons[i], from = x - (port ? 420 : 300), xx = lerp(from, x, lk), a = ss(l0, l0 + 0.3, t) * o1;
          text(s, xx, y, LBL, 600, lockF > 0.3 ? C.amber : C.paper, a); });
        if (lk > 0 && lk < 1) bar(lerp(L.spons[0][0] - 600, L.spons[0][0] - 260, lk), L.spons[0][1] + 24, lerp(L.spons[0][0] - 400, L.spons[0][0] + 260, lk), L.spons[0][1] + 24, 10, 1, V.amber, 0.5 * o1 * (port ? 0 : 1));
        const ja = ss(l1 - 0.05, l1 + 0.2, t) * o1, cy0 = L.chip[1] + LBL * 0.8, cy1 = L.spons[0][1] - LBL * 0.62;
        bar(L.chip[0], cy0, L.chip[0], cy1, 10, 1.4, V.amber, ja * (0.7 + 0.8 * lockF));
      }
    }

    // ======== 9 to 17 s: the pictures ========
    if (t > 9 && t < T.out2[1]) {
      const o2 = ss(9.0, 9.4, t) * (1 - ss(T.out2[0], T.out2[1], t)), F = L.fr, AG = [V.amber, V.silver, V.green], AGC = [C.amber, C.silver, C.green];
      L.pics.forEach(([x, y], i) => text(port ? W.pics[i] : W.pics.join(' '), x, y, L.tpx, 600, C.paper, ss(9.2 + 0.3 * i, 9.8 + 0.3 * i, t) * o2));
      L.cols.forEach((cx, c) => {
        const tt = W.tokens[c], ty = 9.6 + 0.3 * c, n = Math.floor(tt.length * clamp((t - ty) / 0.7));
        text(tt.slice(0, n), cx, L.tok, LBL, 600, t > T.write + T.wstep * c - 0.3 && t < T.write + T.wstep * c + (c < 2 ? T.wstep - 0.3 : T.wdur) ? C.amber : C.paper, o2);
        const r = pics[c], fy = F.y - F.h / 2;
        placeRect(r, cx, F.y, F.w, F.h); r.u.uHasTex.value = 1; r.u.uA.value = tx('v0.3', PICS[c]); r.u.uB.value = r.u.uA.value; r.u.uWhich.value = 0;
        r.u.uEdge.value.set(...AG[c]); r.u.uLines.value = 0; r.u.uScan.value = -1; r.u.uDim.value = 1; r.u.uRad.value = 8;
        const w0 = T.write + T.wstep * c, cp = clamp((t - w0) / T.wdur), im = clamp((t - w0 - T.img) / T.idur);
        r.u.uCode.value = t > w0 ? Math.max(cp, 0.0001) : 0; r.u.uImg.value = im; r.u.uFillA.value = 0.55 * ss(9.6, 10.2, t);
        const tagHit = c === 0 ? [0] : c === 1 ? [1] : [2, 3], fl = tagHit.reduce((s, j) => s + Math.exp(-(((t - T.tags[j] - 0.2) / 0.3) ** 2)), 0);
        r.u.uEdgeI.value = (0.35 + 0.5 * ss(9.6, 10.2, t)) + 0.6 * fl; r.u.uFlash.value = 0.5 * fl; r.u.uOp.value = o2;
        // the agent light: rests under its word, writes the code row by row as a cursor, then returns
        const row = Math.min(NROW - 1, Math.floor(cp * NROW)), fr = cp * NROW - row;
        const cur = [cx - F.w / 2 + (r.u.uInd.value[row] + (rowEnd(r, row) - r.u.uInd.value[row]) * (cp >= 1 ? 1 : fr)) * F.w, fy + (row + 0.5) / NROW * F.h];
        const rest = [cx, L.rest], into = ss(w0 - 0.3, w0, t) * (1 - ss(w0 + T.wdur, w0 + T.wdur + 0.6, t)), p = L2(rest, cur, into);
        const busy = t > w0 && cp < 1 ? 1 : 0;
        pt(p[0], p[1], 46 + 14 * busy, 4 + busy, AG[c], (0.9 + 0.3 * busy) * ss(9.3, 9.8, t) * o2);
        for (let q = 1; q <= 6 && busy; q++) { const cq = Math.max(0, cp - q * 0.004), rq = Math.min(NROW - 1, Math.floor(cq * NROW)), fq = cq * NROW - rq;
          if (rq !== row) break; pt(cx - F.w / 2 + (r.u.uInd.value[rq] + (rowEnd(r, rq) - r.u.uInd.value[rq]) * fq) * F.w, p[1], 14, 1.4, AG[c], 0.5 * (1 - q / 7) * into * o2); }
      });
      W.tags.forEach((s, j) => { const [x, y] = L.tags2[j]; pill(s, x, y, LBL, C.paper, C.green, ss(T.tags[j], T.tags[j] + 0.4, t) * o2); });
    }

    // ======== 17 to 27 s: the rounds ========
    if (t > T.wall - 0.1) {
      const o3 = ss(T.wall - 0.1, T.wall + 0.3, t), WL = L.wall, RC = [V.amber, V.silver, V.green];
      const tileXY = (i) => { const c = i % 10, r = Math.floor(i / 10); return [WL.x0 + WL.w / 2 + c * (WL.w + WL.gap), WL.y0 + WL.h / 2 + r * (WL.h + WL.gap)]; };
      const revXY = (k) => [L.rev.x[k], Array.isArray(L.rev.y) ? L.rev.y[k] : L.rev.y];
      const signK = ss(T.sign, T.sign + 0.8, t);
      // title, then the sign-off
      const [rx, ry, ra] = L.rounds;
      text(W.rounds, rx, ry, L.tpx, 600, C.paper, ss(17.1, 17.7, t) * (1 - ss(T.sign + 0.1, T.sign + 0.5, t)), ra);
      L.signed.forEach(([x, y], i) => { const s = port ? W.signed[i] : W.signed.join(' '), a = ss(T.sign + 0.4 + 0.25 * i, T.sign + 1.0 + 0.25 * i, t);
        if (port && i === 0) { const w1 = meas('v0.3: ', L.spx, 600), wt = meas(s, L.spx, 600), x0 = x - wt / 2; text('v0.3:', x0, y, L.spx, 600, C.green, a, 'left'); text(s.slice(6), x0 + w1, y, L.spx, 600, C.paper, a, 'left'); }
        else if (!port) { const w1 = meas('v0.3: ', L.spx, 600); text('v0.3:', x, y, L.spx, 600, C.green, a, 'left'); text(s.slice(6), x + w1, y, L.spx, 600, C.paper, a, 'left'); }
        else text(s, x, y, L.spx, 600, C.paper, a, 'center'); });
      // the wall of 30 real frames, turning from one version to the next
      for (let i = 0; i < 30; i++) {
        const [x, y] = tileXY(i), c = i % 10, rr = Math.floor(i / 10), name = `${SCN[c]}-${rr + 1}`, app = s5((t - T.wall - c * 0.04 - rr * 0.08) / 0.4);
        const f1 = clamp((t - flipT(0, i)) / 0.4), f2 = clamp((t - flipT(1, i)) / 0.4);
        let A, B, sx = 1;
        if (f1 < 1) { A = 'v0.1'; B = 'v0.2'; sx = Math.abs(Math.cos(Math.PI * f1)); } else { A = 'v0.2'; B = 'v0.3'; sx = Math.abs(Math.cos(Math.PI * f2)); }
        const which = f1 < 1 ? (f1 > 0.5 ? 1 : 0) : (f2 > 0.5 ? 1 : 0), r = wall[i];
        r.u.uPad.value = 10; placeRect(r, x, y, WL.w, WL.h, Math.max(0.02, sx) * lerp(0.6, 1, app)); r.u.uPad.value = 10; r.u.uRad.value = 4; r.u.uGlowW.value = 3;
        r.u.uHasTex.value = 1; r.u.uA.value = tx(A, name); r.u.uB.value = tx(B, name); r.u.uWhich.value = which; r.u.uImg.value = 1; r.u.uCode.value = 0;
        r.u.uLines.value = 0; r.u.uScan.value = -1; r.u.uFillA.value = 0; r.u.uDim.value = 1; r.u.uOp.value = app * o3;
        const flash = Math.exp(-(((t - flipT(0, i) - 0.2) / 0.25) ** 2)) + Math.exp(-(((t - flipT(1, i) - 0.2) / 0.25) ** 2));
        r.u.uEdge.value.set(...(signK > 0 ? V.silver.map((v, j) => lerp(v, V.green[j], signK)) : V.silver)); r.u.uEdgeI.value = 0.18 + 0.6 * flash + 0.35 * signK; r.u.uFlash.value = 0.25 * flash;
      }
      // the reviewers: three lights with their names
      W.reviewers.forEach((s, k) => { const idle = NOTES[1][s] ? 0 : ss(T.flip[0] + 0.4, T.flip[0] + 1.0, t) * (1 - ss(T.sign - 0.2, T.sign + 0.3, t)); // no notes in round 2: dim
        const a = ss(17.4 + 0.15 * k, 17.9 + 0.15 * k, t) * o3 * (1 - 0.7 * idle), [x, y] = revXY(k);
        const sending = notes.reduce((m, n) => m + (n.who === k ? Math.exp(-(((t - n.t0) / 0.18) ** 2)) : 0), 0);
        pt(x, y, 54 + 10 * Math.min(1, sending), 4.5, RC[k], (0.85 + 0.5 * Math.min(1, sending)) * a);
        if (port) text(s, x, L.rev.lab, LBL, 600, C.second, a); else text(s, L.rev.lab, y, LBL, 600, C.second, a, 'left');
        if (signK > 0) { const [wx, wy] = port ? [x, WL.y0 - 8] : [WL.x0 + 10 * (WL.w + WL.gap) - WL.gap + 8, y]; bar(x, y, wx, wy, 12, 1.2, V.green, 0.7 * signK * (1 - 0.5 * ss(T.sign + 1, T.sign + 2, t))); }
      });
      if (signK > 0) { const x0 = WL.x0 - 9, y0 = WL.y0 - 9, x1 = WL.x0 + 10 * (WL.w + WL.gap) - WL.gap + 9, y1 = WL.y0 + 3 * (WL.h + WL.gap) - WL.gap + 9, I = 0.75 * signK;
        bar(x0, y0, x1, y0, 16, 1.4, V.green, I); bar(x0, y1, x1, y1, 16, 1.4, V.green, I); bar(x0, y0, x0, y1, 16, 1.4, V.green, I); bar(x1, y0, x1, y1, 16, 1.4, V.green, I); }
      // the notes: fly from a reviewer to a frame, land as amber ticks, turn green and fade when that frame is redone
      notes.forEach((n) => {
        const [x0, y0] = revXY(n.who), [tx0, ty0] = tileXY(n.tile), tgt = [tx0 + WL.w / 2 - 9 - n.slot * 13, ty0 - WL.h / 2 + 10];
        const u = (t - n.t0) / 0.55; if (u < 0) return;
        if (u < 1) { const e = s5(u), mid = [(x0 + tgt[0]) / 2, Math.min(y0, tgt[1]) - n.arc], v = 1 - e;
          const px = v * v * x0 + 2 * v * e * mid[0] + e * e * tgt[0], py = v * v * y0 + 2 * v * e * mid[1] + e * e * tgt[1];
          pt(px, py, 22, 2, RC[n.who], 1.1 * o3); return; }
        const tf = flipT(n.round, n.tile), ans = ss(tf, tf + 0.25, t), gone = ss(tf + 0.35, tf + 0.9, t);
        tick(tgt[0], tgt[1], 15, ans > 0.5 ? C.green : C.amber, ss(0, 0.15, u - 1) * (1 - gone) * o3);
        const land = Math.exp(-(((u - 1) / 0.25) ** 2)); if (land > 0.02) pt(tgt[0], tgt[1], 30, 2, V.amber, 0.8 * land * o3);
      });
      // the version counter and each version's running time (from the cell's record)
      {
        const C3 = L.ctr, cur = t < flipT(0, 29) + 0.2 ? 0 : t < flipT(1, 29) + 0.2 ? 1 : 2, a = ss(17.3, 17.9, t) * o3, px = 40;
        const parts = []; VERS.forEach((v, i) => { parts.push([v.v, i]); if (i < VERS.length - 1) parts.push([' · ', -1]); });
        const tw = parts.reduce((s, [p]) => s + meas(p, px, 600), 0); let x = C3.x - tw / 2;
        parts.forEach(([p, i]) => { const wd = meas(p, px, 600);
          const reach = i < 0 ? 0 : i === 0 ? 1 : ss((i === 1 ? flipT(0, 0) : flipT(1, 0)), (i === 1 ? flipT(0, 29) : flipT(1, 29)) + 0.3, t);
          const col = i < 0 ? C.dim : i === cur ? (i === 2 && signK > 0 ? C.green : C.amber) : reach > 0.5 ? C.second : C.dim;
          text(p, x + wd / 2, C3.y, px, 600, col, a * (i < 0 ? 0.8 : lerp(0.55, 1, Math.max(reach, i === cur ? 1 : 0))));
          if (i >= 0) text(VERS[i].dur, x + wd / 2, C3.dy, LBL, 400, i === cur ? C.paper : C.second, a * reach * (i === cur ? 1 : 0.6));
          x += wd; });
      }
    }

    pGeo.setDrawRange(0, np); for (const k of ['position', 'aSize', 'aCol', 'aI', 'aCore']) pGeo.attributes[k].needsUpdate = true;
    g.globalAlpha = 1; ovTex.needsUpdate = true;
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of trash) d.dispose(); if (ovTex) ovTex.dispose(); renderer.dispose(); }
  return { render, dispose };
}
