// hf7-mist, v0.6 of the Higgsfield showreel, vertical first. Copied from the mist span of hf4-mist-posters (v0.4) and
// changed for the v0.6 review; the posters span is gone (it lives in hf7-story-posters).
// [0, 9.62] "mist": the mist loop (T3, 14.5 credits) fills the whole frame and plays frame by frame on t, cover-fit and
// softened a little. On "made once for fourteen and a half credits" our code sets the cost, large, and a counter: one
// row of 24 ticks per pass of the loop, one tick per frame. On "Played frame by frame behind our own words" our code
// sets the opening card of one of our films, "How we refresh a session", over the moving mist and draws its teal rule.
// The loop comes round at 5.2 s and a second row starts; on "it loops for free" that row says "free".
// Every word and pill sits above 70% of the height (the player's captions sit below 74%) and below 10% from the top
// (the Reels and Shorts top bar, design.c, 3 Dec 2026). Design: higgsfield-showreel/design.md (S = short side; amber
// only as solid text; teal = drawn by code; one label per picture, bottom left). render(t) is a pure function of t:
// no randomness, every motion computed from t. Apache-2.0.
export const meta = {
  id: 'hf7-mist',
  title: 'Higgsfield v0.6: a mist loop behind our words',
  beat: 'A mist loop made once for fourteen and a half credits plays full frame, frame by frame, behind our own title card and loops for free.',
  seconds: 9.62,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): T3', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
  ],
};

const INK = '#f4f1e8', NAVY = '#0b1420', AMBER = '#ffc857', TEAL = '#5fd0c5';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const FILM = 'How we refresh a session', FILM_LINES = ['How we refresh', 'a session'];
const W_VID = 'Video made by AI', W_CODE = 'Drawn by code';
const LOOP = 5.2, FRAMES = 24;
// voice cues (scene time = voice time): "A mist loop," 0.25; "made once for fourteen and a half credits." 1.58;
// "Played frame by frame behind our own words," 4.74; "it loops for free." 7.80
const T_COST = 1.58, T_TITLE = 4.74, T_RULE = 5.2, T_CODE = 5.5, T_FREE = 7.8;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one picture: uUv is the window in texture space (bottom-up), uClip keeps blur taps inside one sheet frame, uBlur is
// the blur radius in texture units (0 for none)
const FS = `precision highp float;
uniform sampler2D map; uniform vec2 uBlur; uniform vec4 uUv, uClip; uniform float uAlpha, uDim;
varying vec2 vUv;
vec3 tap(vec2 uv){ return texture2D(map, clamp(uv, uClip.xy, uClip.zw)).rgb; }
void main(){
  vec2 uv = uUv.xy + vUv * uUv.zw;
  vec3 c = tap(uv) * 0.2;
  if (uBlur.x > 0.0) {
    for (int i = 0; i < 8; i++) { float a = float(i) * 0.7854; vec2 d = vec2(cos(a), sin(a)) * uBlur;
      c += tap(uv + d) * 0.06 + tap(uv + d * 2.0) * 0.04; }
  } else c = tap(uv);
  gl_FragColor = vec4(c * uDim, uAlpha);
}`;

const loadImg = async (url) => { const im = new Image(); im.src = url; await im.decode(); return im; };

export async function create({ canvas, THREE, reduced }) {
  const mistImg = await loadImg(new URL('../hf-assets/t3-mist-sheet-480.webp', import.meta.url).href);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 1, 1, 0, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const quad = keep(new THREE.PlaneGeometry(1, 1));
  const mtex = keep(new THREE.Texture(mistImg)); mtex.colorSpace = THREE.NoColorSpace; mtex.minFilter = THREE.LinearFilter; mtex.generateMipmaps = false; mtex.needsUpdate = true;

  let W = 0, H = 0;
  const mat = keep(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false,
    uniforms: { map: { value: mtex }, uUv: { value: new THREE.Vector4(0, 0, 1, 1) }, uClip: { value: new THREE.Vector4(0, 0, 1, 1) },
      uBlur: { value: new THREE.Vector2(0, 0) }, uAlpha: { value: 1 }, uDim: { value: 1 } } }));
  const mist = new THREE.Mesh(quad, mat); mist.renderOrder = 1; mist.frustumCulled = false; scene.add(mist);

  const ink = (() => {
    const c = document.createElement('canvas'), t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    const m = new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false })));
    m.renderOrder = 6; m.frustumCulled = false; scene.add(m); return { c, t, m, ctx: c.getContext('2d') };
  })();

  // the cover window of a picture of aspect ia for a rect of aspect ra, centred on (fx, fy)
  const cover = (ia, ra, fx, fy) => {
    let w = 1, h = 1; if (ra < ia) w = ra / ia; else h = ia / ra;
    return [clamp(fx - w / 2, 0, 1 - w), clamp(fy - h / 2, 0, 1 - h), w, h];
  };
  const rrect = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  // design.md section 3: "made by AI" a solid ink pill, navy words; "Drawn by code" a teal outline pill, teal words.
  // (x, yb) is the bottom-left corner. Returns the pill's height.
  const pill = (c, text, x, yb, fs, kind, alpha) => {
    c.save(); c.font = `600 ${fs}px ${FONT}`; c.textBaseline = 'middle';
    const tw = c.measureText(text).width, lh = fs * 1.2, ph = Math.round(fs * 0.35 + lh), pw = tw + fs * 1.1, y0 = yb - ph;
    if (alpha > 0.001) {
      c.globalAlpha = alpha; rrect(c, x, y0, pw, ph, Math.min(ph / 2, fs * 0.78));
      if (kind === 'ai') { c.fillStyle = INK; c.fill(); c.fillStyle = NAVY; }
      else { c.fillStyle = 'rgba(11,20,32,0.78)'; c.fill(); c.strokeStyle = TEAL; c.lineWidth = 2; c.stroke(); c.fillStyle = TEAL; }
      c.fillText(text, x + fs * 0.55, y0 + fs * 0.175 + lh * 0.5 + fs * 0.05);
    }
    c.restore(); return ph;
  };

  let L = null;
  const layout = (w, h) => {
    const port = h > w, s = Math.min(w, h) / 720, C = ink.ctx, safe = h * 0.7, top = Math.max(h * 0.1, 24 * s), pad = 24 * s;
    // the film's title card: one line in landscape, its own two lines in portrait, 68 px at S = 720 (56 at least)
    const lines = port ? FILM_LINES : [FILM];
    let fs = Math.round(72 * s); C.font = `600 ${fs}px ${FONT}`;
    const widest = Math.max(...lines.map((l) => C.measureText(l).width)), fit = (w * 0.84) / widest;
    if (fit < 1) fs = Math.max(Math.round(56 * s), Math.floor(fs * fit));
    const tcy = port ? h * 0.47 : h * 0.56;
    L = { port, s, safe, top, pad, lines, fs, tcy, label: Math.round(28 * s) };
  };

  const spanMist = (t, w, h) => {
    const { s, port, safe, top, pad, lines, fs, tcy, label } = L, C = ink.ctx;
    // the frame of the clip at t (manifest: floor((t mod 5.2) / 5.2 * 24)), cut out of the 6 x 4 sheet
    const f = Math.floor(((t % LOOP) / LOOP) * FRAMES) % FRAMES, col = f % 6, rowi = Math.floor(f / 6);
    const win = cover(16 / 9, w / h, port ? 0.42 : 0.5, 0.5), fx = (col + win[0]) / 6, fy = (rowi + win[1]) / 4;
    const inset = 1.5 / 2880, insetY = 1.5 / 1080, blurTex = port ? 1.0 : 0.6; // in source pixels of one 480 x 270 frame
    mist.position.set(w / 2, h / 2, 0); mist.scale.set(w, h, 1);
    mat.uniforms.uUv.value.set(fx, 1 - fy - win[3] / 4, win[2] / 6, win[3] / 4);
    mat.uniforms.uClip.value.set(col / 6 + inset, 1 - rowi / 4 - 1 / 4 + insetY, col / 6 + 1 / 6 - inset, 1 - rowi / 4 - insetY);
    mat.uniforms.uBlur.value.set(blurTex / 2880, blurTex / 1080); mat.uniforms.uAlpha.value = 1;
    // the mist darkens a little under our words, so they read; never hidden
    mat.uniforms.uDim.value = 1 - 0.18 * sstep(T_TITLE - 0.2, T_TITLE + 0.4, t);

    // the one label of the one picture (the whole frame), bottom left above the caption band
    pill(C, W_VID, pad, safe - pad, label, 'ai', sstep(0, 0.3, t));

    // the cost, on "made once for fourteen and a half credits": amber as solid text, large
    const ca = sstep(T_COST, T_COST + 0.3, t), x0 = pad + 4 * s;
    let y = top + Math.round(64 * s) * 0.8;
    if (ca > 0) {
      C.save(); C.globalAlpha = ca; C.textBaseline = 'alphabetic'; C.shadowColor = 'rgba(5,10,18,0.8)'; C.shadowBlur = 14 * s;
      C.font = `600 ${Math.round(64 * s)}px ${FONT}`; C.fillStyle = AMBER; C.fillText('14.5 credits', x0, y);
      const cw = C.measureText('14.5 credits').width;
      C.font = `600 ${Math.round(40 * s)}px ${FONT}`; C.fillStyle = INK; C.fillText('once', x0 + cw + 18 * s, y);
      C.restore();
    }
    // the counter: one row per pass of the loop, 24 ticks, one per frame of the clip, lit as each frame plays
    if (ca > 0) {
      const n = Math.floor(t / LOOP) + 1, tick = 10 * s, tg = 4 * s, nameW = 126 * s, rh = 52 * s, bar = FRAMES * tick + (FRAMES - 1) * tg;
      C.save(); C.textBaseline = 'middle'; C.fontVariantNumeric = 'tabular-nums';
      for (let k = 1; k <= n; k++) {
        const yy = y + 40 * s + (k - 0.5) * rh, cur = k === n, lit = cur ? f + 1 : FRAMES;
        const enter = k > 1 ? sstep(0, 0.3, t - (k - 1) * LOOP) : 1, ra = cur ? 1 : 0.75;
        C.shadowColor = 'rgba(5,10,18,0.85)'; C.shadowBlur = 10 * s;
        C.globalAlpha = ca * enter * ra; C.font = `600 ${Math.round(32 * s)}px ${FONT}`; C.fillStyle = cur ? TEAL : INK;
        C.fillText(`loop ${k}`, x0, yy);
        C.shadowBlur = 0;
        for (let j = 0; j < FRAMES; j++) {
          C.globalAlpha = ca * enter * (j < lit ? ra : 0.28); C.fillStyle = TEAL;
          C.fillRect(Math.round(x0 + nameW + j * (tick + tg)), Math.round(yy - 13 * s), Math.round(tick), Math.round(26 * s));
        }
        if (cur) { C.globalAlpha = ca * enter; C.fillStyle = INK; C.fillRect(Math.round(x0 + nameW + f * (tick + tg)), Math.round(yy - 17 * s), Math.round(tick), Math.round(34 * s)); }
        // on "it loops for free": the second pass says what it cost
        if (k >= 2) {
          C.globalAlpha = enter * sstep(T_FREE, T_FREE + 0.3, t); C.fillStyle = TEAL; C.shadowColor = 'rgba(5,10,18,0.85)'; C.shadowBlur = 10 * s;
          C.font = `600 ${Math.round(40 * s)}px ${FONT}`; C.fillText('free', x0 + nameW + bar + 20 * s, yy);
          C.shadowBlur = 0;
        }
      }
      C.restore();
    }

    // our own words over the moving mist, on "behind our own words": the title card, set by code, and its teal rule
    const ta = sstep(T_TITLE, T_TITLE + 0.5, t);
    if (ta > 0) {
      const lh = fs * 1.12, y0 = tcy - (lines.length - 1) * lh / 2 + (1 - ta) * 14 * s;
      C.save(); C.font = `600 ${fs}px ${FONT}`; C.textAlign = 'center'; C.textBaseline = 'alphabetic'; C.fillStyle = INK; C.globalAlpha = ta;
      C.shadowColor = 'rgba(5,10,18,0.75)'; C.shadowBlur = 18 * s;
      lines.forEach((l, i) => C.fillText(l, w / 2, y0 + i * lh));
      const tw = Math.max(...lines.map((l) => C.measureText(l).width));
      C.restore();
      const ra = sstep(T_RULE, T_RULE + 0.6, t), ry = Math.round(y0 + (lines.length - 1) * lh + fs * 0.42) + 0.5;
      if (ra > 0) { C.save(); C.strokeStyle = TEAL; C.lineWidth = 3 * s; C.beginPath(); C.moveTo(w / 2 - tw / 2 * ra, ry); C.lineTo(w / 2 + tw / 2 * ra, ry); C.stroke(); C.restore(); }
      C.save(); C.font = `600 ${label}px ${FONT}`; const cw = C.measureText(W_CODE).width + label * 1.1; C.restore();
      pill(C, W_CODE, Math.round(w / 2 - cw / 2), ry + 26 * s + label * 1.55, label, 'code', sstep(T_CODE, T_CODE + 0.4, t));
    }
  };

  const render = (time, w, h) => {
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = 8.4;
    if (w !== W || h !== H) {
      W = w; H = h; renderer.setSize(w, h, false); cam.right = w; cam.top = h; cam.updateProjectionMatrix();
      ink.c.width = w; ink.c.height = h; ink.t.dispose(); ink.m.position.set(w / 2, h / 2, 0); ink.m.scale.set(w, h, 1);
      layout(w, h);
    }
    const C = ink.ctx; C.setTransform(1, 0, 0, 1, 0, 0); C.clearRect(0, 0, w, h);
    spanMist(t, w, h);
    ink.t.needsUpdate = true;
    renderer.clear(); renderer.render(scene, cam);
  };
  const dispose = () => { for (const x of trash) x.dispose(); renderer.dispose(); };
  return { render, dispose };
}
