// Beat 5 of not-an-ai-video, "The two piles". One half-full battery draws itself, close and large; then the camera pulls
// back while 2,600 identical batteries, at the same true scale, fill in row by row beside it, until the half battery is
// one tiny cell ringed in amber. The size difference is the picture: one block battery is exactly the half battery's
// full outline, so the zoom is the only thing that changes. The first 560 batteries (top-left, row by row) are solid,
// the rest outline only: a mid-sized open model against the largest one measured. Beside the half battery, one more,
// dashed, with a "?": the AI that wrote the code, not measured yet. render(t) is a pure function of t. WebGL through the THREE
// passed in: one InstancedMesh for the block, one quad for paper and grid, one quad for the flat type. A lab scene
// component (see ../harness.js). Apache-2.0. By c.productions-notai.
import { C, FONT } from '../notai-style/tokens.js';

export const meta = {
  id: 'notai-batteries',
  title: 'The two piles: 560 to 2,600 charges and a half',
  beat: 'Beat 5. The same films, made by a video model, would take between about 560 and 2,600 charges of an iPad battery, depending on the model; drawn by code, about half a charge, plus the AI writing not measured yet. Both piles at the same scale.',
  seconds: 10,
  sources: [
    { title: 'Hugging Face, How Much Power does a SOTA Open Video Model Use?', url: 'https://huggingface.co/blog/jdelavande/text-to-video-energy-cost' },
    { title: 'Apple, iPad Air technical specifications (28.93 Wh battery)', url: 'https://www.apple.com/ipad-air/specs/' },
    { title: 'Upper bound for drawing: an iPad Air battery (28.93 Wh) drained in two hours, about 14.5 W', url: 'https://www.apple.com/ipad-air/specs/' },
    { title: 'The studio\'s scenes.json (3,779 s of film made by code)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions' },
  ],
};

// ---- The numbers, computed here from their inputs ----
const FILM_S = 3779;                     // seconds of film the studio has made by code (scenes.json, 33 versions)
const CLIP_WH = 109, CLIP_S = 5.4;       // Hugging Face: about 109 Wh for one 5.4-second clip from the largest open model
const MID_WH = 26, MID_S = 6.1;          // Hugging Face, same article: about 26 Wh for one 6.1-second clip from a mid-sized open model
const IPAD_WH = 28.93;                   // Apple: iPad Air battery
const TABLET_W = 14.5;                   // drawn: a 28.93 Wh battery drained in about two hours, an upper bound
const GEN_WH = FILM_S * CLIP_WH / CLIP_S;                // 3,779 x 20.19 = about 76,280 Wh, about 76 kWh (linear, an estimate)
const CHARGES_RAW = GEN_WH / IPAD_WH;                    // about 2,637
const CHARGES = Math.round(CHARGES_RAW / 100) * 100;     // "about 2,600": to the nearest hundred
const MID_RAW = FILM_S * MID_WH / MID_S / IPAD_WH;      // 3,779 x 26 / 6.1 / 28.93 = about 557
const MID = Math.round(MID_RAW / 10) * 10;               // "about 560": to the nearest ten
const DRAWN_WH = FILM_S * TABLET_W / 3600;               // about 15.2 Wh
const DRAWN_CHARGE = DRAWN_WH / IPAD_WH;                 // about 0.53: "about half a charge"
const COLS = 52, ROWS = CHARGES / COLS;                  // 52 by 50: exactly the 2,600 claimed, one battery each
if (!Number.isInteger(ROWS)) throw new Error(`charges ${CHARGES} do not make a ${COLS}-wide block`);
const MID_ROWS = Math.floor(MID / COLS), MID_REST = MID % COLS;   // 560 = 10 full rows of 52 and 40 more, from the top-left
const HALF = 0.5;                                        // the amber fill shown: "about half" (0.53 computed)

// ---- One battery, in world units (at the end, 1 unit = 1 px): body 9 x 7, nub 1 x 3, pitch 12 x 9 (12 x 8 in portrait) ----
const BW = 10, BH = 7, PX = 12; let PY = 9;   // PY: the row pitch, set per layout (8 in portrait, for room below the block)
const S0 = 30;                           // the close-up: 30 px a unit, so the battery is 300 px wide
const fmt = (n) => n.toLocaleString('en-GB');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const step12 = (t) => Math.floor(t * 12 + 1e-6) / 12;   // drawn things move at 12 a second; the camera moves smoothly
const lineW = (s) => Math.round(1 + 2 * clamp(Math.log(s) / Math.log(S0), 0, 1));   // 3 px close, 1 px at true scale
const gapW = (s) => (s < 1.5 ? 0 : Math.max(1, Math.round(s * 0.5)));   // at true scale a solid chip: reads as one thing each

// Layouts at true scale (s = 1). block: top-left on screen; hero: the half battery's cell (col, row) beside the block.
const LAY = {
// keep: the labels' zone (x0, y0, x1, y1); the block is never drawn inside it, so the words and the pile never overlap.
// rule: in portrait an ink rule under the labels, the edge of the block's zone.
// Everything that matters sits above y 830 in portrait and y 520 in landscape: the player's captions sit below.
// half: the "½" marker's type size; tagEnd: the marker's top relative to the half battery's centre at rest.
// head: the headline's type size; labs: [dy from top, words, size, weight]; leader: a line from the block's edge to the
// labels (landscape); bracket: x of the 560 bracket in the block's left margin; q: the "?" battery (centre, body size,
// words' top-left, type size, line gap); drawn: the "Drawn by code" lines' type size and gap.
  port: { py: 8, block: [49, 278], hero: [0, 53], start: [230, 600], top: [49, 128], head: 68, labs: [[76, 'largest model measured: about 2,600', 28, 700]], tag: 'below',
    small: [49, 240], smallLines: 1, smallMax: 650, keep: [0, 0, 720, 274], rule: 272, bracket: 38, half: 60, tagEnd: [42, -30.5], drawn: [28, 32],
    q: { c: [54, 778], b: [44, 30], txt: [96, 750], size: 26, gap: 32 } },
  land: { py: 9, block: [64, 40], hero: [54, 36], start: [880, 380], top: [760, 40], head: 72, labs: [[92, 'largest model measured:', 32, 400], [130, 'about 2,600 charges', 32, 700]], tag: 'right',
    small: [760, 222], smallLines: 2, keep: [748, 0, 1280, 290], leader: [692, 149, 748], bracket: 52, half: 80, tagEnd: [0, -50.5], drawn: [32, 40],
    q: { c: [717, 452], b: [44, 30], txt: [761, 430], size: 30, gap: 36 } },
};

const T_DRAW = [-0.45, 0.9], T_NUB = 1.0, T_FILL = [1.05, 1.45], T_HALF = 1.45;   // the outline is a third drawn at t = 0
const T_PULL = [2, 8], T_FILLIN = [2.4, 7.4], T_RING = [7.4, 7.9], T_MID = 7.4, T_HOLD = 8, T_Q = 8.6, T_SMALL = 9.0;

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.autoClear = true; renderer.setClearColor(C.ground, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene();
  const col = (hex) => new THREE.Vector3(...['r', 'g', 'b'].map((k, i) => parseInt(hex.slice(1 + 2 * i, 3 + 2 * i), 16) / 255));
  const U = { uRes: { value: new THREE.Vector2(720, 1280) }, uCam: { value: new THREE.Vector2() }, uS: { value: 1 },
    uLine: { value: 1 }, uGap: { value: 1 }, uCount: { value: 0 }, uKeep: { value: new THREE.Vector4(0, 0, 0, 0) }, uGround: { value: col(C.ground) }, uGrid: { value: col(C.grid) },
    uCoral: { value: col(C.coral) } };
  const head = `uniform vec2 uRes; uniform vec2 uCam; uniform float uS;
    vec2 toScreen(vec2 w) { return (w - uCam) * uS + uRes * 0.5; }
    vec4 toClip(vec2 p) { return vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0); }
`;
  const fhead = `${head} vec2 fragPx() { return vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y); }`;

  // Paper and a faint grid in world space, two levels (3 and 36 units), each shown only while its lines are far apart:
  // the grid rushing together is how the pull-back is felt. Flat lines, no blur.
  const quad = new THREE.PlaneGeometry(2, 2);
  const groundMat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `${fhead} uniform vec3 uGround; uniform vec3 uGrid;
      float lineAt(vec2 w, float g) { vec2 d = abs(fract(w / g + 0.5) - 0.5) * g * uS; float px = g * uS;
        float on = (min(d.x, d.y) < 0.5) ? 1.0 : 0.0; return on * clamp((px - 10.0) / 20.0, 0.0, 1.0); }
      void main() { vec2 w = (fragPx() - 0.5 - uRes * 0.5) / uS + uCam;
        float a = max(lineAt(w, 3.0) * 0.45, lineAt(w, 36.0) * 0.8);
        gl_FragColor = vec4(mix(uGround, uGrid, a), 1.0); }` });
  const ground = new THREE.Mesh(quad, groundMat); ground.frustumCulled = false; ground.renderOrder = 0; scene.add(ground);

  // The 2,600: one InstancedMesh, each instance a full battery (coral outline, paper gap, coral fill), drawn with hard
  // pixel edges from a screen-space test so the 1 px lines stay crisp at every zoom.
  const bGeo = new THREE.InstancedBufferGeometry(); 
  bGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0], 3));
  bGeo.setIndex([0, 2, 1, 2, 3, 1]);
  const offs = new Float32Array(CHARGES * 2), order = new Float32Array(CHARGES), mid = new Float32Array(CHARGES);
  bGeo.setAttribute('aOff', new THREE.InstancedBufferAttribute(offs, 2)); bGeo.setAttribute('aIdx', new THREE.InstancedBufferAttribute(order, 1));
  bGeo.setAttribute('aMid', new THREE.InstancedBufferAttribute(mid, 1));
  bGeo.instanceCount = CHARGES;
  const bMat = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, depthTest: false, depthWrite: false,
    vertexShader: `${head} attribute vec2 aOff; attribute float aIdx; attribute float aMid; uniform float uCount; varying vec2 vTL; varying float vMid;
      void main() { vTL = toScreen(aOff); vMid = aMid;
        if (aIdx >= uCount) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        vec2 p = vTL + position.xy * vec2(${BW}.0, ${BH}.0) * uS + (position.xy * 2.0 - 1.0) * 2.0;
        gl_Position = toClip(p); }`,
    fragmentShader: `${fhead} uniform vec4 uKeep; uniform float uLine; uniform float uGap; uniform vec3 uCoral; uniform vec3 uGround; varying vec2 vTL; varying float vMid;
      bool inR(vec2 q, vec2 a, vec2 b) { return q.x >= a.x && q.x < b.x && q.y >= a.y && q.y < b.y; }
      void main() { vec2 q = fragPx() - floor(vTL + 0.5); float s = uS;
        vec2 body = floor(vec2(9.0, 7.0) * s + 0.5);
        bool nub = inR(q, vec2(body.x, floor(2.0 * s + 0.5)), vec2(floor(10.0 * s + 0.5), floor(5.0 * s + 0.5)));
        bool inB = inR(q, vec2(0.0), body);
        if (!inB && !nub) discard;
        vec2 f = fragPx(); if (f.x >= uKeep.x && f.x < uKeep.z && f.y >= uKeep.y && f.y < uKeep.w) discard;
        bool edge = nub || !inR(q, vec2(uLine), body - uLine);
        bool fill = vMid > 0.5;   // the mid-sized model's 560: solid; the rest of the 2,600: outline only
        gl_FragColor = vec4((edge || fill) ? uCoral : uGround, 1.0); }` });
  const block = new THREE.Mesh(bGeo, bMat); block.frustumCulled = false; block.renderOrder = 1; scene.add(block);

  // Flat type, the half battery, its ring and the cursor: a 2D canvas the size of the frame, on a quad over the rest.
  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 2; scene.add(hudMesh);

  let W = 0, H = 0, L = null, orient = '';
  function layout(w, h) {
    const P = h >= w, key = P ? 'port' : 'land'; L = LAY[key]; PY = L.py;
    if (orient === key) return; orient = key;
    // Fill order: row by row outward from the row nearest the half battery, starting at its side.
    const near = Math.min(L.hero[1], ROWS - 1), rows = [...Array(ROWS).keys()].sort((a, b) => Math.abs(a - near) - Math.abs(b - near) || b - a);
    let k = 0;
    for (const r of rows) for (let i = 0; i < COLS; i++) {
      const c = P ? i : COLS - 1 - i; offs[2 * k] = c * PX; offs[2 * k + 1] = r * PY; order[k] = k; mid[k] = r * COLS + c < MID ? 1 : 0; k++;
    }
    bGeo.attributes.aOff.needsUpdate = true; bGeo.attributes.aIdx.needsUpdate = true; bGeo.attributes.aMid.needsUpdate = true;
  }

  function text(s, x, y, { size = 32, weight = 400, color = C.ink, align = 'left', base = 'top', bg = false } = {}) {
    g.font = `${weight} ${size}px ${FONT}`;
    if (bg) { const m = g.measureText(s); g.fillStyle = C.ground; g.fillRect(x - 8, y - 2, m.width + 16, size * 1.22); } // paper under the words while the block slides past
    g.fillStyle = color; g.textAlign = align; g.textBaseline = base; g.fillText(s, x, y);
    return g.measureText(s).width;
  }
  // "½" in ink on an amber marker (96 px landscape, 68 px portrait); returns the marker's width.
  function halfTag(x, y, a = 1, px = 96) {
    if (a <= 0) return 0; g.font = `700 ${px}px ${FONT}`; const k = px / 96, tw = g.measureText('½').width, bw = Math.round(tw + 28 * k), bh = 104 * k;
    g.fillStyle = C.amber; g.fillRect(x, y, bw, Math.round(bh * a)); if (a >= 1) text('½', x + Math.round(14 * k), y + Math.round(6 * k), { size: px, weight: 700 });
    return bw;
  }

  // The half battery, drawn in the 2D layer with the same shape rules as the shader, so the two match at every scale.
  function hero(tlx, tly, s, tq) {
    const Lw = lineW(s), Gw = gapW(s), x0 = Math.round(tlx), y0 = Math.round(tly), bw = Math.round(9 * s), bh = Math.round(7 * s);
    const per = 2 * (bw + bh), drawn = clamp((tq - T_DRAW[0]) / (T_DRAW[1] - T_DRAW[0]), 0, 1) * per;
    if (drawn < per) { // construction lines first: the battery's box, dashed, before the ink goes down
      g.strokeStyle = C.slate; g.lineWidth = 1; g.setLineDash([6, 6]); g.strokeRect(x0 + 0.5, y0 + 0.5, Math.round(10 * s) - 1, bh - 1);
      g.beginPath(); g.moveTo(x0 + bw + 0.5, y0); g.lineTo(x0 + bw + 0.5, y0 + bh); g.stroke(); g.setLineDash([]);
    }
    g.fillStyle = C.ink; let left = drawn, tip = null;
    const seg = (len, f) => { const d = clamp(left, 0, len); if (d > 0) f(d); if (left > 0 && left <= len) tip = d; left -= len; return d; };
    let tipXY = null;
    seg(bw, (d) => { g.fillRect(x0, y0, d, Lw); tipXY = [x0 + d, y0]; });
    seg(bh, (d) => { g.fillRect(x0 + bw - Lw, y0, Lw, d); tipXY = [x0 + bw, y0 + d]; });
    seg(bw, (d) => { g.fillRect(x0 + bw - d, y0 + bh - Lw, d, Lw); tipXY = [x0 + bw - d, y0 + bh]; });
    seg(bh, (d) => { g.fillRect(x0, y0 + bh - d, Lw, d); tipXY = [x0, y0 + bh - d]; });
    if (tq >= T_NUB) g.fillRect(x0 + bw, y0 + Math.round(2 * s), Math.round(10 * s) - bw, Math.round(5 * s) - Math.round(2 * s));
    const f = HALF * clamp((tq - T_FILL[0]) / (T_FILL[1] - T_FILL[0]), 0, 1), inset = Lw + Gw, fw = bw - 2 * inset;
    if (f > 0) { g.fillStyle = C.amber; g.fillRect(x0 + inset, y0 + inset, Math.round(fw * f), bh - 2 * inset); }
    if (drawn < per && drawn > 0 && tipXY) { // the cursor at the tip of the stroke: a small ink pen nib
      const [cx, cy] = tipXY; g.fillStyle = C.ink; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 10, cy + 26); g.lineTo(cx + 26, cy + 10); g.closePath(); g.fill();
      g.fillStyle = C.amber; g.fillRect(cx + 15, cy + 15, 7, 7);
    }
    if (f > 0 && tq < T_FILL[1]) { const fx = x0 + inset + Math.round(fw * f); g.fillStyle = C.ink; g.fillRect(fx, y0 + inset - 6, 3, bh - 2 * inset + 12); }
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), tq = step12(t);
    if (w !== W || h !== H) { W = w; H = h; renderer.setSize(w, h, false); hud.width = w; hud.height = h; U.uRes.value.set(w, h); }
    layout(w, h); const P = h >= w;

    // Camera: log zoom from 30 px a unit to 1, the half battery's screen position eased from the close-up to its place.
    // The zoom leaves quickly (so the first neighbours come into view as they are counted) and settles slowly.
    const x = clamp((t - T_PULL[0]) / (T_PULL[1] - T_PULL[0]), 0, 1), e = smooth(x), s = Math.pow(S0, Math.pow(1 - x, 2.2));
    const heroW = [L.hero[0] * PX, L.hero[1] * PY], heroC = [heroW[0] + BW / 2, heroW[1] + BH / 2];
    const endC = [L.block[0] + heroC[0], L.block[1] + heroC[1]];
    const scr = [L.start[0] + (endC[0] - L.start[0]) * e, L.start[1] + (endC[1] - L.start[1]) * e];
    const cam = [heroC[0] - (scr[0] - w / 2) / s, heroC[1] - (scr[1] - h / 2) / s];
    if (e >= 1) { cam[0] = -(L.block[0] - w / 2); cam[1] = -(L.block[1] - h / 2); } // exact pixels at rest
    const toS = (x, y) => [(x - cam[0]) * s + w / 2, (y - cam[1]) * s + h / 2];

    // The block fills in row by row, stepped, a little faster as it goes.
    const fp = clamp((tq - T_FILLIN[0]) / (T_FILLIN[1] - T_FILLIN[0]), 0, 1), n = Math.round(CHARGES * Math.pow(fp, 1.25));
    U.uCam.value.set(cam[0], cam[1]); U.uS.value = s; U.uLine.value = lineW(s); U.uGap.value = gapW(s); U.uCount.value = n; U.uKeep.value.set(...L.keep);

    g.clearRect(0, 0, w, h);
    const [hx, hy] = toS(heroW[0], heroW[1]); hero(hx, hy, s, tq);
    const hc = toS(heroC[0], heroC[1]);

    // The ring: amber, drawn round once the block is full.
    const rp = clamp((tq - T_RING[0]) / (T_RING[1] - T_RING[0]), 0, 1);
    if (rp > 0) { g.strokeStyle = C.amber; g.lineWidth = 6; g.beginPath(); g.arc(hc[0], hc[1], 20, -Math.PI / 2, -Math.PI / 2 + rp * Math.PI * 2); g.stroke();
      g.strokeStyle = C.ink; g.lineWidth = 1; g.beginPath(); g.arc(hc[0], hc[1], 23.5, -Math.PI / 2, -Math.PI / 2 + rp * Math.PI * 2); g.stroke(); }

    // "½" rides with its battery: from beside the close-up to its place beside the ring.
    const heroPx = 10 * s, tagIn = tq >= T_HALF ? 1 : 0;
    // The tag hugs its battery at every scale: a fixed gap past the battery's edge (room for the ring at the end).
    // In portrait it starts below the close-up and ends beside the tiny cell, just under the block.
    const off = L.tag === 'below' ? [-52 + (L.tagEnd[0] + 52) * e, (3.5 * s + 28.5) * (1 - e) + L.tagEnd[1] * e] : [heroPx / 2 + 39, L.tagEnd[1]];
    const tagX = Math.round(hc[0] + off[0]), tagY = Math.round(hc[1] + off[1]);
    const tagW = halfTag(tagX, tagY, tagIn, L.half), kt = L.half / 96;
    if (tagIn && t >= T_HOLD) { // the drawn line beside the "½"
      const dl = Math.min(2, Math.floor((tq - T_HOLD) * 6) + 1), x = tagX + tagW + 20, [ds, dg] = L.drawn;
      const lines = ['Drawn by code:', 'about half a charge'];
      for (let i = 0; i < dl; i++) text(lines[i], x, tagY + Math.round(6 * kt) + i * dg, { size: ds, weight: i ? 700 : 400 });
    }

    // The generated pile's count, top: it counts while the block fills, then rests on "560 to 2,600".
    const [bx, by] = L.block;
    if (n > 0) {
      const [lx, ly] = L.top, bg = e < 1;
      const done = n >= CHARGES && t >= T_RING[0];
      if (done) { let hx = lx; hx += text(fmt(MID), hx, ly, { size: L.head, weight: 700, color: C.coral }); hx += text(' to ', hx, ly, { size: L.head, weight: 400, color: C.coral }); text(fmt(CHARGES), hx, ly, { size: L.head, weight: 700, color: C.coral }); }
      else if (n >= MID) text(fmt(n), lx, ly, { size: L.head, weight: 700, color: C.coral, bg }); // shown from the mid-sized model's figure up, so every number on screen is one the voice says or passes through
      L.labs.forEach(([dy, s, size, weight]) => text(s, lx, ly + dy, { size, weight, bg }));
    }
    if (L.rule && n > 0) { // portrait: an ink bracket over the whole block, under its label
      g.fillStyle = C.ink; const rw = COLS * PX - 2; g.fillRect(bx, L.rule, rw, 2); g.fillRect(bx, L.rule, 2, 6); g.fillRect(bx + rw - 2, L.rule, 2, 6);
    }
    if (L.leader && n > 0 && e >= 1) { const [x0, y0, x1] = L.leader; g.fillStyle = C.ink; g.fillRect(x0, y0, x1 - x0, 2); g.fillRect(x0, y0 - 4, 2, 10); } // landscape: block to its label

    // The mid-sized model's 560: a bracket in the block's left margin (10 full rows and 40 more), then its words on the
    // solid rows, paper on coral.
    if (tq >= T_MID && e >= 1) {
      const ms = Math.floor((tq - T_MID) * 12 + 1e-6), bh = MID_ROWS * PY + 7, xb = L.bracket, grow = Math.min(1, (ms + 1) / 4);
      g.fillStyle = C.ink; g.fillRect(xb, by, 2, Math.round(bh * grow)); g.fillRect(xb, by, 8, 2);
      if (grow >= 1) g.fillRect(xb, by + bh - 2, 8, 2);
      if (ms >= 4) {
        const words = `mid-sized model: about ${fmt(MID)}`.split(' '), k = Math.min(words.length, ms - 3), s = words.slice(0, k).join(' ');
        g.font = `700 30px ${FONT}`; const full = g.measureText(words.join(' ')).width, py = by + Math.round((MID_ROWS * PY - 2 - 44) / 2);
        g.fillStyle = C.coral; g.fillRect(bx + 8, py, Math.round(full + 24), 44); text(s, bx + 20, py + 6, { size: 30, weight: 700, color: C.ground });
      }
    }

    // One more battery beside the half one: dashed slate, a "?" inside, what is not measured yet.
    if (tq >= T_Q) {
      const qs = Math.floor((tq - T_Q) * 12 + 1e-6), { c, b, txt, size, gap } = L.q, f = Math.min(1, (qs + 1) / 6);
      const x0 = Math.round(c[0] - (b[0] + 4) / 2), y0 = Math.round(c[1] - b[1] / 2), per = 2 * (b[0] + b[1]);
      g.strokeStyle = C.slate; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath(); let left = per * f, px = x0 + 1, py = y0 + 1; g.moveTo(px, py);
      for (const [dx, dy] of [[b[0] - 2, 0], [0, b[1] - 2], [2 - b[0], 0], [0, 2 - b[1]]]) { const len = Math.abs(dx + dy), u = Math.min(1, left / len); px += dx * u; py += dy * u; g.lineTo(px, py); left -= len; if (left <= 0) break; }
      g.stroke(); g.setLineDash([]);
      if (f >= 1) { g.fillStyle = C.slate; g.fillRect(x0 + b[0], y0 + Math.round(b[1] * 0.3), 4, Math.round(b[1] * 0.4)); text('?', c[0] - 2, y0 + Math.round(b[1] / 2), { size: 24, weight: 700, color: C.slate, align: 'center', base: 'middle' }); }
      if (qs >= 6) {
        const lines = [['+ AI writing (code, script, reviews):', 400], ['not measured yet', 700]], k = Math.min(2, Math.floor((qs - 6) / 3) + 1);
        for (let i = 0; i < k; i++) text(lines[i][0], txt[0], txt[1] + i * gap, { size, weight: lines[i][1] });
      }
    }
    if (tq >= T_SMALL) { const [sx, sy] = L.small, o = { size: 24, color: C.slate };
      if (L.smallLines === 4) { ['iPad Air battery,', `${IPAD_WH} Wh ·`, 'estimates ·', 'sources on the page'].forEach((s, i) => text(s, sx, sy + i * 26, o)); } // portrait: beside the half battery
      else if (L.smallLines === 2) { text(`iPad Air battery, ${IPAD_WH} Wh ·`, sx, sy, o); text('estimates · sources on the page', sx, sy + 30, o); }
      else { const str = `iPad Air battery, ${IPAD_WH} Wh · estimates · sources on the page`; g.font = `400 24px ${FONT}`; // one line, fitted to the block's width
        o.size = Math.min(24, Math.floor(24 * L.smallMax / g.measureText(str).width)); text(str, sx, sy, o); }
    }
    tex.needsUpdate = true;
    renderer.render(scene, camera);
  }

  return {
    render,
    dispose() { quad.dispose(); bGeo.dispose(); groundMat.dispose(); bMat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); },
  };
}

export const numbers = { GEN_WH, CHARGES_RAW, CHARGES, MID_RAW, MID, DRAWN_WH, DRAWN_CHARGE };
