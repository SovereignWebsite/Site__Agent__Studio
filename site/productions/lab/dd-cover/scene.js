// The cover of dev-debriefs film 01: frame 0 is the whole punchline as one picture, readable at phone size.
// One web page with one door; an amber solid path up to real AWS, a teal dashed path down to its glass twin
// ("synthetic"); a coral cross on the twin side where a call out of the twin is stopped ("nothing leaks").
// Frame 0 is complete. 0.6 to 2.9 s: one call runs to real AWS and an identical one to the twin, both come back.
// 3.0 to 4.0 s: a third call reaches the twin, tries to leave it and is stopped at the coral cross. 4 to 6 s: hold.
// A lab scene (see ../harness.js). Every frame is a pure function of t; no randomness. Helpers are copied from
// ../dd-world/scene.js, not imported. Apache-2.0.
export const meta = {
  id: 'dd-cover',
  title: 'Cover: real AWS or its twin',
  beat: 'The cover: one page with one door, a solid amber path to real AWS and a dashed teal path to a synthetic twin; the same call goes to both and comes back, and a call trying to leave the twin is stopped.',
  seconds: 6,
  sources: [
    { title: 'Site__Platform__AWS, dev debrief 01 fact sheet, blocks a and e (transport.js:5-30; test/twin.e2e.cjs:105)', url: 'https://github.com/SovereignWebsite/Site__Platform__AWS' },
  ],
};

// Everything a later film may change.
export const params = {
  // headline lines per orientation; each line is a list of [text, colour key] runs (ink, amber, teal)
  headline: {
    landscape: [[['Real AWS', 'amber'], [' or its ', 'ink'], ['twin', 'teal'], ['.', 'ink']], [['One page. Same code.', 'ink']]],
    portrait: [[['Real AWS', 'amber']], [['or its ', 'ink'], ['twin', 'teal'], ['.', 'ink']], [['One page.', 'ink']], [['Same code.', 'ink']]],
  },
  labels: { real: 'real AWS', twin: 'twin: break it safely', synthetic: 'synthetic', noServer: 'no server', noLeak: 'nothing leaks' },
  doors: 6, // service doors drawn in each world (no names: they would not read at phone size)
  times: { go: 0.6, run: 1.0, dwell: 0.3, third: 3.0, thirdRun: 0.6, rise: 0.4, stop: 4.0 },
};

const NAVY = '#0b1420', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', CORAL = '#ff6b5e';
const SANS = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const SS = 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const cubic = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const soft = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const pop = (x) => { x = clamp(x); return x <= 0 ? 1 : 1 + 0.45 * Math.sin(Math.PI * x) * (1 - x); };
const COL = { ink: INK, amber: AMBER, teal: TEAL };

// Layout in frame px (y down). Text sizes are on the canvas: headline >= 64 px, every other word >= 40 px.
const LAYOUTS = {
  landscape: { w: 1280, h: 720, head: { x: 64, y: 30, size: 72, lh: 84 },
    win: [64, 226, 392, 336], door: [456, 394], real: [690, 204, 526, 148], twin: [690, 426, 526, 148],
    label: 50, sub: 42, small: 42, doorW: 36, doorH: 50, doorsPerRow: 6, doorGap: 10, cross: [1154, 389], noLeakRight: 1122, synth: 'besideDoors', twinWrap: false, winBody: 'row' },
  portrait: { w: 720, h: 1280, head: { x: 40, y: 34, size: 84, lh: 96 },
    win: [36, 520, 200, 290], door: [236, 665], real: [300, 436, 388, 150], twin: [300, 740, 388, 262],
    label: 50, sub: 42, small: 42, doorW: 34, doorH: 46, doorsPerRow: 6, cross: [654, 668], noLeakRight: 622, synth: 'line', twinWrap: true, winBody: 'stack' },
};

export async function create({ canvas, THREE, reduced }) {
  try { await Promise.all([document.fonts.load(`400 40px ${SANS}`), document.fonts.load(`600 40px ${SANS}`)]); } catch (e) { /* system fonts only */ }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); renderer.setPixelRatio(1); renderer.autoClear = false; renderer.setClearColor(NAVY, 1);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const world = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 1, 0, -1, -10, 10);
  const quad = keep(new THREE.PlaneGeometry(1, 1));
  const font = (size, weight = 400) => `${weight} ${size}px ${SANS}`;
  const rr = (x, X, Y, W, H, r) => { x.beginPath(); x.roundRect(X, Y, W, H, r); };
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * SS); c.height = Math.ceil(h * SS); const x = c.getContext('2d'); x.scale(SS, SS); x.lineCap = 'round'; x.lineJoin = 'round'; draw(x, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return { tex: t, w, h }; };
  const card = (T, order = 5, color = 0xffffff) => { const m = new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: T.tex, color, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }))); m.renderOrder = order; m.userData.T = T; world.add(m); return m; };
  // place a card with its centre at frame px (x, y down)
  const place = (m, x, y, s = 1, op = 1) => { if (m.userData.dot) s *= 1.5; place0(m, x, y, s, op); }, place0 = (m, x, y, s, op) => { const T = m.userData.T; m.visible = op > 0.004 && s > 1e-4; m.scale.set(T.w * s, T.h * s, 1); m.position.set(x, -y, 0); m.material.opacity = op; };

  // the paths: a cubic from the page's door to the left middle of each world
  const curve = (a, b) => { const k = 0.5 * (b[0] - a[0]); return [a, [a[0] + k, a[1]], [b[0] - k, b[1]], b]; };
  const at = (c, u) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * c[0][i] + 3 * v * v * u * c[1][i] + 3 * v * u * u * c[2][i] + u * u * u * c[3][i]); };
  const geo = (L) => { const entry = (r) => [r[0], r[1] + r[3] / 2], d = [L.door[0] + 6, L.door[1]];
    return { toReal: curve(d, entry(L.real)), toTwin: curve(d, entry(L.twin)), stubBase: [L.cross[0], L.twin[1]], stubTop: [L.cross[0], L.cross[1]] }; };

  // the still: everything on frame 0, drawn once per orientation
  const doorShape = (x, X, Y, W, H, kind) => { rr(x, X, Y, W, H, 6);
    if (kind === 'twin') { x.fillStyle = 'rgba(95,208,197,0.10)'; x.fill(); x.setLineDash([6, 5]); x.strokeStyle = TEAL; x.lineWidth = 2.5; x.stroke(); x.setLineDash([]); x.fillStyle = TEAL; }
    else { x.fillStyle = kind === 'live' ? 'rgba(255,200,87,0.16)' : NAVY; x.fill(); x.strokeStyle = kind === 'live' ? AMBER : INK; x.lineWidth = 2.5; x.stroke(); x.fillStyle = kind === 'live' ? AMBER : INK; }
    x.beginPath(); x.arc(X + W - 9, Y + H / 2 + 3, 3, 0, 7); x.fill(); };
  const runs = (x, line, X, Y) => { let cx = X; for (const [s, k] of line) { x.fillStyle = COL[k]; x.fillText(s, cx, Y); cx += x.measureText(s).width; } return cx; };
  const still = (L) => tex(L.w, L.h, (x) => {
    // headline
    const hd = L.head; x.font = font(hd.size, 600); x.textBaseline = 'alphabetic';
    params.headline[L === LAYOUTS.portrait ? 'portrait' : 'landscape'].forEach((line, i) => { const end = runs(x, line, hd.x, hd.y + hd.size * 0.95 + i * hd.lh); if (end > L.w - hd.x + 4) console.warn('dd-cover: headline line too wide', end); });
    // the page: a browser window, its one door on the right edge
    const [wx, wy, ww, wh] = L.win; rr(x, wx, wy, ww, wh, 8); x.fillStyle = NAVY; x.fill(); x.lineWidth = 3; x.strokeStyle = INK; x.stroke();
    x.beginPath(); x.moveTo(wx, wy + 44); x.lineTo(wx + ww, wy + 44); x.stroke();
    x.globalAlpha = 0.6; x.lineWidth = 2.5; for (const cx of [22, 42, 62]) { x.beginPath(); x.arc(wx + cx, wy + 22, 6, 0, 7); x.stroke(); }
    x.globalAlpha = 0.3; rr(x, wx + 86, wy + 12, ww - 110, 20, 10); x.stroke();
    const stack = L.winBody === 'stack', nb = stack ? 2 : 3; x.fillStyle = INK; for (let i = 0; i < nb; i++) { rr(x, wx + 26, wy + 70 + i * 26, (ww - 110) * [1, 0.75, 0.88][i], 10, 4); x.fill(); } x.globalAlpha = 1;
    // "no server": an empty dashed box, struck
    const bw = 70, bh = 62, bx = stack ? wx + ww / 2 - bw / 2 : wx + 26, by = stack ? wy + 132 : wy + wh - 100; rr(x, bx, by, bw, bh, 6); x.setLineDash([8, 6]); x.lineWidth = 2.5; x.strokeStyle = 'rgba(244,241,232,0.7)'; x.stroke(); x.setLineDash([]);
    x.beginPath(); x.moveTo(bx - 6, by + bh + 6); x.lineTo(bx + bw + 6, by - 6); x.lineWidth = 3; x.strokeStyle = INK; x.stroke();
    x.font = font(L.small); x.fillStyle = INK; x.textBaseline = 'middle';
    if (stack) { x.textAlign = 'center'; x.fillText(params.labels.noServer, wx + ww / 2, by + bh + 46); x.textAlign = 'left'; } else x.fillText(params.labels.noServer, bx + bw + 16, by + bh / 2 + 2);
    const G = geo(L);
    // the two paths: amber solid to real AWS, teal dashed to the twin
    const stroke = (c, col, dash) => { x.beginPath(); x.moveTo(...c[0]); x.bezierCurveTo(...c[1], ...c[2], ...c[3]); x.strokeStyle = col; x.lineWidth = 6; x.setLineDash(dash); x.stroke(); x.setLineDash([]); };
    stroke(G.toReal, AMBER, []); stroke(G.toTwin, TEAL, [16, 12]);
    // the door (drawn over the window edge and the path starts)
    const dw = 52, dh = 72, dx = L.door[0] - dw / 2, dy = L.door[1] - dh / 2; rr(x, dx, dy, dw, dh, 7); x.fillStyle = NAVY; x.fill(); x.lineWidth = 3; x.strokeStyle = INK; x.stroke();
    x.beginPath(); x.moveTo(dx + 2, dy + 2); x.lineTo(dx + 14, dy + 9); x.lineTo(dx + 14, dy + dh - 9); x.lineTo(dx + 2, dy + dh - 2); x.closePath(); x.fillStyle = 'rgba(244,241,232,0.18)'; x.fill(); x.stroke();
    // the two worlds
    const world = (r, live) => { const [X, Y, W, H] = r; rr(x, X, Y, W, H, 10);
      if (live) { x.fillStyle = 'rgba(255,200,87,0.08)'; x.fill(); x.strokeStyle = AMBER; x.lineWidth = 3.5; x.stroke(); }
      else { x.fillStyle = 'rgba(95,208,197,0.08)'; x.fill(); x.setLineDash([14, 10]); x.strokeStyle = TEAL; x.lineWidth = 3.5; x.stroke(); x.setLineDash([]); }
      x.font = font(L.label, 600); x.textBaseline = 'alphabetic'; x.fillStyle = live ? AMBER : TEAL; const ly = Y + 18 + L.label * 0.9;
      const lab = live ? params.labels.real : params.labels.twin, ci = lab.indexOf(': ');
      const lines = !live && L.twinWrap && ci > 0 ? [lab.slice(0, ci + 1), lab.slice(ci + 2)] : [lab];
      lines.forEach((s, i) => { x.fillText(s, X + 22, ly + i * L.label * 1.12); if (X + 22 + x.measureText(s).width > X + W - 16) console.warn('dd-cover: panel label too wide', s); });
      let top = ly + (lines.length - 1) * L.label * 1.12 + 18;
      if (!live && L.synth === 'besideDoors') { x.font = font(L.sub); x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText(params.labels.synthetic, X + W - 22, top + L.doorH / 2 + 2); x.textAlign = 'left'; x.textBaseline = 'alphabetic'; }
      else if (!live) { x.font = font(L.sub); x.fillText(params.labels.synthetic, X + 22, top + L.sub * 0.8); top += L.sub * 1.2; }
      const n = params.doors, per = L.doorsPerRow, rows = Math.ceil(n / per), gap = L.doorGap || (per === 6 && L.doorW < 40 ? 10 : 14);
      for (let i = 0; i < n; i++) { const c = i % per, rw = Math.floor(i / per); doorShape(x, X + 22 + c * (L.doorW + gap), top + rw * (L.doorH + 12), L.doorW, L.doorH, live ? 'live' : 'twin'); }
      return rows; };
    world(L.real, true); world(L.twin, false);
    // the stopped call: a short dashed teal stub up out of the twin, ending at the coral cross
    x.beginPath(); x.moveTo(...G.stubBase); x.lineTo(G.stubTop[0], G.stubTop[1] + 16); x.setLineDash([8, 7]); x.strokeStyle = TEAL; x.lineWidth = 4; x.stroke(); x.setLineDash([]);
    x.font = font(L.small); x.fillStyle = INK; x.textBaseline = 'middle'; x.textAlign = 'right'; x.fillText(params.labels.noLeak, L.noLeakRight, L.cross[1] + 2); x.textAlign = 'left';
  });
  const crossTex = tex(44, 44, (x) => { x.strokeStyle = CORAL; x.lineWidth = 7; x.beginPath(); x.moveTo(8, 8); x.lineTo(36, 36); x.moveTo(36, 8); x.lineTo(8, 36); x.stroke(); });
  const ringTex = tex(96, 96, (x) => { x.strokeStyle = CORAL; x.lineWidth = 4; x.beginPath(); x.arc(48, 48, 44, 0, 7); x.stroke(); });
  const dotTex = tex(30, 30, (x) => { const g = x.createRadialGradient(15, 15, 0, 15, 15, 15); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,0.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 30, 30); });
  const glowTex = (w, h, col) => tex(w, h, (x) => { rr(x, 2, 2, w - 4, h - 4, 10); x.fillStyle = col; x.fill(); });

  // ground: navy wash and a faint dot grid (no camera move on the cover, so no parallax to show)
  const bgU = { uRes: { value: new THREE.Vector2(1, 1) }, uPx: { value: 1 } };
  const bgScene = new THREE.Scene(), bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  bgScene.add(new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform vec2 uRes; uniform float uPx;
      void main(){ vec2 q = gl_FragCoord.xy - 0.5 * uRes; float r = length(q / uRes.y);
        vec3 c = mix(vec3(0.071, 0.149, 0.227), vec3(0.043, 0.078, 0.125), smoothstep(0.05, 0.95, r));
        vec2 g = mod(q / uPx, 34.0) - 17.0; float d = length(g) * uPx; c = mix(c, vec3(0.957, 0.945, 0.91), 0.12 * smoothstep(1.6, 0.6, d));
        gl_FragColor = vec4(c, 1.0); }` }))));

  const built = {};
  const build = (key) => { const L = LAYOUTS[key];
    const o = { L, G: geo(L), still: card(still(L), 2), glowR: card(glowTex(L.real[2], L.real[3], 'rgba(255,200,87,0.16)'), 1), glowT: card(glowTex(L.twin[2], L.twin[3], 'rgba(95,208,197,0.16)'), 1),
      cross: card(crossTex, 8), ring: card(ringTex, 7), dA: card(dotTex, 9, new THREE.Color(AMBER)), dT: card(dotTex, 9, new THREE.Color(TEAL)), d3: card(dotTex, 9, new THREE.Color(TEAL)), dX: card(dotTex, 9, new THREE.Color(CORAL)) };
    for (const k of ['dA', 'dT', 'd3', 'dX']) o[k].userData.dot = true;
    return o; };
  const hideAll = (o) => { for (const k of Object.keys(o)) if (o[k] && o[k].isMesh) o[k].visible = false; };

  let W = 0, H = 0;
  function render(tIn, w, h) {
    if (w !== W || h !== H) { W = w; H = h; renderer.setSize(w, h, false); }
    const t = reduced ? 0 : clamp(tIn, 0, meta.seconds), key = h > w ? 'portrait' : 'landscape';
    for (const k of Object.keys(built)) if (k !== key) hideAll(built[k]);
    const o = built[key] || (built[key] = build(key)), L = o.L, G = o.G, T = params.times;
    // the frame maps the layout (L.w x L.h) onto the canvas
    cam.left = 0; cam.right = L.w; cam.top = 0; cam.bottom = -L.h; cam.updateProjectionMatrix();
    bgU.uRes.value.set(w, h); bgU.uPx.value = Math.min(w, h) / 720;
    place(o.still, L.w / 2, L.h / 2);

    // one call to each world, then both come back along the same path
    const out = (t - T.go) / T.run, back = (t - T.go - T.run - T.dwell) / T.run;
    const leg = (c, m) => { if (out > 0 && out < 1) return [at(c, cubic(out)), 1]; if (back > 0 && back < 1) return [at(c, 1 - cubic(back)), 1]; if (out >= 1 && back <= 0) return [c[3], 0]; return [c[0], -1]; };
    const fade = (u) => soft(u / 0.08) * (1 - soft((u - 0.92) / 0.08));
    for (const [m, c] of [[o.dA, G.toReal], [o.dT, G.toTwin]]) { const [p, s] = leg(c, m); const u = out > 0 && out < 1 ? out : back; place(m, p[0], p[1], 1, s > 0 ? Math.max(0.0, fade(u)) : 0); }
    const arrive = soft((t - T.go - T.run) / 0.12) * (1 - soft((t - T.go - T.run - T.dwell - 0.1) / 0.35));
    place(o.glowR, L.real[0] + L.real[2] / 2, L.real[1] + L.real[3] / 2, 1, arrive);
    // the third call: to the twin, then up out of it, stopped at the coral cross
    const u3 = (t - T.third) / T.thirdRun, ur = (t - T.third - T.thirdRun) / T.rise;
    if (u3 > 0 && u3 < 1) { const p = at(G.toTwin, cubic(u3)); place(o.d3, p[0], p[1], 1, fade(u3)); }
    else if (ur > 0 && ur < 1) { const k = ur * ur; place(o.d3, mix(G.stubBase[0], G.stubTop[0], k), mix(G.stubBase[1], G.stubTop[1] + 14, k), 1, 1); }
    else place(o.d3, 0, 0, 1, 0);
    const twinGlow = Math.max(arrive, soft((t - T.third - T.thirdRun + 0.05) / 0.12) * (1 - soft((t - T.stop) / 0.4)));
    place(o.glowT, L.twin[0] + L.twin[2] / 2, L.twin[1] + L.twin[3] / 2, 1, twinGlow);
    const hit = (t - T.stop) / 0.7; place(o.dX, G.stubTop[0], G.stubTop[1] + 14, mix(1.3, 0.2, soft(hit / 0.5)), hit > 0 && hit < 0.5 ? 1 - soft(hit / 0.5) : 0);
    place(o.cross, L.cross[0], L.cross[1], pop(hit), 1);
    place(o.ring, L.cross[0], L.cross[1], mix(0.4, 1.3, soft(hit)), hit > 0 && hit < 1 ? 0.8 * (1 - soft(hit)) : 0);

    renderer.clear(); renderer.render(bgScene, bgCam); renderer.render(world, cam);
  }
  return { render, dispose() { for (const x of trash) x.dispose(); renderer.dispose(); } };
}
