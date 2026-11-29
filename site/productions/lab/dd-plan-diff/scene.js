// Nothing by surprise: beat 5 of dev-debriefs film 01. Shown in the twin.
// 0 to 1 s: from the browser window the camera lands on a split pane, a plan for a role's trust policy, "Now" and
// "After you approve". 1 to 4.5 s: the diff draws: context lines in mono (the subject's value is a hatched bar, never a
// value), one line out (ink 45%, struck, "-") and one line in (ink, "+", a dashed teal rule because this is the twin).
// 4.5 to 6 s: a cursor reaches "Approve" and presses it. 6 to 8.5 s: freeze; the camera widens, a read arrow goes out to
// the AWS role and back, "unchanged since shown". 8.5 to 11 s: the change lands: the new line crosses into "Now", the
// role takes it, a tick, and the result line. 11 to 12 s: hold.
// A lab scene (see ../harness.js). Every frame is a pure function of t; nothing random. Every label and time comes from
// `params`. Look and helpers copied from ../dd-door (same series). Apache-2.0.
export const meta = {
  id: 'dd-plan-diff',
  title: 'Nothing by surprise',
  beat: 'Every change is a plan, now and after; you press Approve, and for a trust policy the page reads the role again first, applies only if it is unchanged since shown, then checks. Shown in the twin.',
  seconds: 12,
  sources: [
    { title: 'Site__Platform__AWS, dev debrief 01 fact sheet, block d (plan.js:11-67; app.js:416-437)', url: 'https://github.com/SovereignWebsite/Site__Platform__AWS' },
  ],
};

export const params = {
  badge: 'TWIN ONLY',
  corner: 'synthetic data',
  page: 'page',
  planTitle: 'Plan: role trust policy',
  paneTitles: ['Now', 'After you approve'],
  // The policy, trimmed: at most 6 lines, about 31 characters. `change` marks the row the plan changes; `bar` is a hatched
  // placeholder (design.md section 5), never a value.
  context: [
    { text: '"StringEquals": {' },
    { text: '  "…:sub": [' },
    { change: true },
    { text: '    ', bar: 1.5 },
    { text: '  ]' },
  ],
  removed: '    subject A',
  added: '    subject B',
  button: 'Approve',
  role: 'AWS role',
  roleWorld: 'twin',
  reread: 'unchanged since shown',
  result: 'Applied and checked in the twin (synthetic, not your AWS)',
  times: {
    zoom: [0.1, 0.9], rows: 1.0, rowStep: 0.2, rowDur: 0.35, strike: 2.5, added: 3.3,
    cursorIn: 4.5, cursorAt: 5.25, press: 5.35, release: 5.7,
    readCam: [6.0, 6.8], out: 6.65, outDur: 0.55, back: 7.35, backDur: 0.55, label: 7.85,
    backCam: [8.4, 9.2], fly: 8.65, flyDur: 0.75, roleTakes: 9.0, settle: 9.55, tick: 9.8, result: 10.1, still: 11.5, end: 12,
  },
};

const P = params, T = P.times;
const C = { navy: '#0b1420', ink: '#f4f1e8', teal: '#5fd0c5' };
const SANS = 'Inter, system-ui, "Segoe UI", sans-serif', MONO = '"JetBrains Mono", "DejaVu Sans Mono", ui-monospace, monospace';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const cubic = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const win = (t, a, d) => cubic((t - a) / d);
const lin = (t, a, d) => clamp((t - a) / d);
const outBack = (x) => { x = clamp(x); const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

// Layout in world units, y up. Landscape: the two panes side by side, the role to the right. Portrait: the panes stacked,
// the role above. Shots are boxes (centre x, centre y, width, height) the camera fits above the caption band.
const PW = 7.0, PH = 4.4, LH = 0.6, FS = 0.32, RW = 6.3;
const LAYOUT = {
  land: {
    win: [0.15, 0.6, 15.9, 7.6], header: [-7.3, 2.9], panes: [[-3.65, 0.2], [3.95, 0.2]], button: [6.6, -2.75], bw: 2.4, result: [-7.3, -2.75], wrap: false,
    role: [12.2, 0.3], roleWH: [4.4, 3.0], label: [12.2, 2.45], out: [[8.3, 0.9], [9.85, 0.9]], back: [[9.85, -0.3], [8.3, -0.3]], vertical: false,
    cursor: [[8.6, -1.45], [6.85, -2.93]],
    shots: { wide: [3.0, 0.3, 23.2, 10.0], pane: [0.15, -0.02, 14.8, 6.35], read: [3.6, 0.4, 22.0, 8.6] },
  },
  port: {
    win: [0, 2.2, 7.9, 12.8], header: [-3.55, 7.2], panes: [[0, 4.4], [0, -0.6]], button: [2.45, -3.6], bw: 2.4, result: [-3.55, -3.45], wrap: true, btnGoes: true,
    role: [0, 11.55], roleWH: [4.4, 3.0], label: [0, 13.6], out: [[-0.55, 8.75], [-0.55, 9.95]], back: [[0.55, 9.95], [0.55, 8.75]], vertical: true,
    cursor: [[3.4, -5.0], [2.7, -3.78]],
    shots: { wide: [0, 4.0, 9.2, 19.0], pane: [0, 1.75, 8.4, 11.8], read: [0, 6.45, 8.4, 14.8] },
  },
};
// How much each part is in focus in each shot (non-targets fade to 25%).
const FOCUS = {
  wide: { chrome: 1, bar: 1, code: 1, now: 1, after: 1, btn: 1, role: 1, read: 1 },
  pane: { chrome: 1, bar: 0, code: 1, now: 1, after: 1, btn: 1, role: 0.25, read: 0.25 },
  read: { chrome: 0.25, bar: 0.25, code: 0.12, now: 1, after: 0.25, btn: 0.25, role: 1, read: 1 },
};

export async function create({ canvas, THREE, reduced }) {
  try { await Promise.all([document.fonts.load(`600 40px ${SANS}`), document.fonts.load(`400 40px ${SANS}`), document.fonts.load(`400 40px ${MONO}`)]); } catch (e) { /* system fallbacks */ }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1); renderer.autoClear = false;
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const unit = keep(new THREE.PlaneGeometry(1, 1));

  // ---- 2D pen: draw into a canvas texture in world units (origin top-left, y down); copied from dd-door ----
  const texOf = (w, h, k, draw) => {
    const c = document.createElement('canvas'); c.width = Math.max(2, Math.ceil(w * k)); c.height = Math.max(2, Math.ceil(h * k));
    const x = c.getContext('2d'); x.lineCap = 'round'; x.lineJoin = 'round';
    const pen = {
      x, k,
      rr(px, py, pw, ph, r, o = {}) { x.beginPath(); x.roundRect(px * k, py * k, pw * k, ph * k, r * k); if (o.fill) { x.fillStyle = o.fill; x.fill(); } if (o.stroke) { x.strokeStyle = o.stroke; x.lineWidth = (o.lw || 0.045) * k; x.setLineDash(o.dash ? o.dash.map((d) => d * k) : []); x.stroke(); x.setLineDash([]); } },
      line(pts, o = {}) { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a * k, b * k) : x.moveTo(a * k, b * k))); x.strokeStyle = o.stroke || C.ink; x.lineWidth = (o.lw || 0.045) * k; x.setLineDash(o.dash ? o.dash.map((d) => d * k) : []); x.stroke(); x.setLineDash([]); },
      poly(pts, o = {}) { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a * k, b * k) : x.moveTo(a * k, b * k))); x.closePath(); if (o.fill) { x.fillStyle = o.fill; x.fill(); } if (o.stroke) { x.strokeStyle = o.stroke; x.lineWidth = (o.lw || 0.045) * k; x.stroke(); } },
      circle(cx, cy, r, o = {}) { x.beginPath(); x.arc(cx * k, cy * k, r * k, 0, Math.PI * 2); if (o.fill) { x.fillStyle = o.fill; x.fill(); } if (o.stroke) { x.strokeStyle = o.stroke; x.lineWidth = (o.lw || 0.045) * k; x.stroke(); } },
      text(s, px, py, o = {}) { x.font = `${o.weight || 400} ${(o.size || 0.46) * k}px ${o.mono ? MONO : SANS}`; x.fillStyle = o.color || C.ink; x.textAlign = o.align || 'left'; x.textBaseline = o.base || 'middle'; x.fillText(s, px * k, py * k); return x.measureText(s).width / k; },
      hatch(px, py, pw, ph) { // design.md section 5: outline at 35%, diagonal hatching at 18%, never a value
        x.save(); x.beginPath(); x.roundRect(px * k, py * k, pw * k, ph * k, 0.04 * k); x.clip();
        x.strokeStyle = 'rgba(244,241,232,0.18)'; x.lineWidth = 0.025 * k; const step = 0.09;
        for (let s = -ph; s < pw + ph; s += step) { x.beginPath(); x.moveTo((px + s) * k, (py + ph) * k); x.lineTo((px + s + ph) * k, py * k); x.stroke(); }
        x.restore(); x.beginPath(); x.roundRect(px * k, py * k, pw * k, ph * k, 0.04 * k); x.strokeStyle = 'rgba(244,241,232,0.35)'; x.lineWidth = 0.022 * k; x.stroke(); },
    };
    draw(pen, w, h);
    const tx = keep(new THREE.CanvasTexture(c)); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.generateMipmaps = true; return tx;
  };
  const mctx = document.createElement('canvas').getContext('2d');
  const measure = (s, size, o = {}) => { mctx.font = `${o.weight || 400} ${size * 100}px ${o.mono ? MONO : SANS}`; return mctx.measureText(s).width / 100; };

  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -50, 50);
  let order = 0;
  const plane = (tex, w, h, parent = scene) => { const m = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }))); m.scale.set(w, h, 1); m.renderOrder = order++; m.userData.w = w; m.userData.h = h; parent.add(m); return m; };
  const block = (w, h, k, draw, parent) => plane(texOf(w, h, k, draw), w, h, parent);
  const show = (m, x, y, op, s = 1) => { m.visible = op > 0.003; m.position.set(x, y, 0); m.scale.set(m.userData.w * s, m.userData.h * s, 1); m.material.opacity = clamp(op); m.material.map.repeat.set(1, 1); m.material.map.offset.set(0, 0); };
  // Draw-on: show only fraction k of a block, measured from one side ('l', 'r', 't' or 'b'), with (x, y) its full centre.
  const wipe = (m, x, y, op, k, side = 'l') => {
    const { w, h } = m.userData, tx = m.material.map; k = clamp(k); m.visible = op > 0.003 && k > 0.002; m.material.opacity = clamp(op);
    if (side === 'l' || side === 'r') { tx.repeat.set(k, 1); tx.offset.set(side === 'l' ? 0 : 1 - k, 0); m.scale.set(w * k, h, 1); m.position.set(side === 'l' ? x - w / 2 + w * k / 2 : x + w / 2 - w * k / 2, y, 0); }
    else { tx.repeat.set(1, k); tx.offset.set(0, side === 't' ? 1 - k : 0); m.scale.set(w, h * k, 1); m.position.set(x, side === 't' ? y + h / 2 - h * k / 2 : y - h / 2 + h * k / 2, 0); }
  };

  // ---- ground: navy gradient and a faint dot grid that moves at 0.6 of the blocks (parallax); copied from dd-door ----
  const bgU = { uRes: { value: new THREE.Vector2(1280, 720) }, uCam: { value: new THREE.Vector2() }, uPx: { value: 50 }, uRef: { value: 50 } };
  const bg = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: /* glsl */`
      uniform vec2 uRes, uCam; uniform float uPx, uRef;
      void main(){
        vec2 p = gl_FragCoord.xy - 0.5 * uRes;
        float r = length(p / uRes.y);
        vec3 c = mix(vec3(0.071, 0.149, 0.227), vec3(0.043, 0.078, 0.125), smoothstep(0.05, 0.95, r));
        float s = uRef * pow(uPx / uRef, 0.6);
        vec2 g = p / s + uCam * 0.6; float sp = 0.7;
        vec2 f = (fract(g / sp + 0.5) - 0.5) * sp * s;
        float d = smoothstep(1.7, 0.6, length(f));
        c += vec3(0.957, 0.945, 0.91) * d * 0.075;
        gl_FragColor = vec4(c, 1.0);
      }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  const K = 160; // texture pixels per world unit for anything with words
  const changeRow = Math.max(0, P.context.findIndex((r) => r.change));
  const build = (portrait) => {
    const L = portrait ? LAYOUT.port : LAYOUT.land, root = new THREE.Group(); root.visible = false; scene.add(root);
    const o = { L, root };
    // the browser window, its bar and the plan's title
    { const [, , w, h] = L.win;
      o.win = block(w + 0.2, h + 0.2, 60, (p) => {
        p.rr(0.1, 0.1, w, h, 0.12, { stroke: C.ink, fill: 'rgba(11,20,32,0.5)' });
      }, root);
      // the bar is its own block, so it can step aside while the camera is in close (it would sit under the badge)
      o.bar = block(w + 0.2, 1.0, 60, (p) => {
        p.line([[0.1, 0.85], [w + 0.1, 0.85]], { stroke: 'rgba(244,241,232,0.5)', lw: 0.035 });
        [0.45, 0.75, 1.05].forEach((x) => p.circle(x, 0.47, 0.08, { stroke: 'rgba(244,241,232,0.55)', lw: 0.03 }));
        p.text(P.page, 1.45, 0.48, { size: 0.4, weight: 600 });
      }, root); }
    const hw = measure(P.planTitle, 0.5, { weight: 600 }) + 0.3;
    o.header = block(hw, 0.7, K, (p) => p.text(P.planTitle, 0.05, 0.36, { size: 0.5, weight: 600 }), root); o.headerW = hw;
    // the two panes: outline, heading, a rule under it
    o.panes = P.paneTitles.map((title) => block(PW + 0.2, PH + 0.2, K, (p) => {
      p.rr(0.1, 0.1, PW, PH, 0.12, { stroke: C.ink, lw: 0.04 });
      p.text(title, 0.45, 0.6, { size: 0.47, weight: 600 });
      p.line([[0.1, 1.05], [PW + 0.1, 1.05]], { stroke: 'rgba(244,241,232,0.35)', lw: 0.03 });
    }, root));
    o.titleW = P.paneTitles.map((s) => measure(s, 0.47, { weight: 600 }));
    // "what you were shown": a dashed teal outline round the Now pane while the role is read again
    o.nowFill = block(PW, PH, 30, (p, w, h) => p.rr(0, 0, w, h, 0.12, { fill: 'rgba(95,208,197,0.12)' }), root);
    o.nowRing = block(PW + 0.5, PH + 0.5, 60, (p) => p.rr(0.1, 0.1, PW + 0.3, PH + 0.3, 0.2, { stroke: C.teal, lw: 0.05, dash: [0.18, 0.13] }), root);
    // rows: one texture per context line (shared by both panes), the removed and the added line
    const rowTex = (str, bar) => (p) => { const tw = p.text(str, 0.02, LH / 2, { size: FS, mono: true }); if (bar) p.hatch(tw + 0.08, LH / 2 - 0.1, bar, 0.2); };
    o.rows = P.context.map((r) => (r.change ? null : [0, 1].map(() => block(RW, LH, K, rowTex(r.text, r.bar), root))));
    o.removed = block(RW, LH, K, rowTex(P.removed), root);
    const ind = measure(P.removed.match(/^\s*/)[0], FS, { mono: true }), sw = measure(P.removed, FS, { mono: true }) - ind;
    o.strike = block(sw + 0.16, 0.12, K, (p) => p.line([[0.06, 0.06], [sw + 0.1, 0.06]], { stroke: C.ink, lw: 0.035 }), root); o.strikeX = ind - 0.06 + (sw + 0.16) / 2;
    o.minus = block(0.4, LH, K, (p) => p.text('-', 0.2, LH / 2, { size: FS, mono: true, align: 'center', color: 'rgba(244,241,232,0.45)' }), root);
    const addRow = () => ({
      band: block(PW - 0.2, LH - 0.06, 40, (p, w, h) => p.rr(0, 0, w, h, 0.06, { fill: 'rgba(95,208,197,0.08)' }), root),
      rule: block(0.12, LH, K, (p) => p.line([[0.06, 0.05], [0.06, LH - 0.05]], { stroke: C.teal, lw: 0.04, dash: [0.13, 0.08] }), root),
      plus: block(0.4, LH, K, (p) => p.text('+', 0.2, LH / 2, { size: FS, mono: true, align: 'center' }), root),
      text: block(RW, LH, K, rowTex(P.added), root),
    });
    o.add = addRow(); o.fly = addRow();
    // Approve, pressed fill, and the cursor
    const [bw, bh] = [L.bw, 0.8];
    o.btn = block(bw + 0.2, bh + 0.2, K, (p) => { p.rr(0.1, 0.1, bw, bh, 0.16, { stroke: C.ink, fill: C.navy }); p.text(P.button, 0.1 + bw / 2, 0.1 + bh / 2 + 0.02, { size: 0.38, weight: 600, align: 'center' }); }, root);
    o.btnLit = block(bw + 0.2, bh + 0.2, 40, (p) => p.rr(0.1, 0.1, bw, bh, 0.16, { fill: 'rgba(244,241,232,0.16)' }), root);
    o.cursor = block(0.62, 0.86, K, (p) => p.poly([[0.06, 0.06], [0.06, 0.7], [0.21, 0.56], [0.33, 0.8], [0.43, 0.75], [0.31, 0.51], [0.52, 0.5]], { fill: C.navy, stroke: C.ink, lw: 0.04 }), root);
    o.ripple = block(1.4, 1.4, 60, (p) => p.circle(0.7, 0.7, 0.62, { stroke: C.ink, lw: 0.035 }), root);
    // the AWS role, in the twin: dashed teal, 8% teal fill; three short lines stand for its trust policy
    const [rw, rh] = L.roleWH, mini = [[0.4, 1.4, 2.5], [0.7, 1.85, 2.0], [0.7, 2.3, 1.5]];
    o.role = block(rw + 0.2, rh + 0.2, K, (p) => {
      p.rr(0.1, 0.1, rw, rh, 0.14, { stroke: C.teal, lw: 0.045, dash: [0.16, 0.12], fill: 'rgba(95,208,197,0.08)' });
      p.text(P.role, 0.4, 0.62, { size: 0.5, weight: 600 });
      p.text(P.roleWorld, rw - 0.2, 0.62, { size: 0.46, weight: 600, color: C.teal, align: 'right' });
      mini.forEach(([x, y, l], i) => { if (i !== 0) p.line([[0.1 + x, y], [0.1 + x + l, y]], { stroke: 'rgba(244,241,232,0.5)', lw: 0.05 }); });
    }, root);
    o.roleLit = block(rw + 0.2, rh + 0.2, 40, (p) => p.rr(0.1, 0.1, rw, rh, 0.14, { fill: 'rgba(95,208,197,0.1)' }), root);
    const m0 = mini[0];
    o.miniOld = block(m0[2] + 0.2, 0.2, 80, (p) => p.line([[0.1, 0.1], [m0[2] + 0.1, 0.1]], { stroke: 'rgba(244,241,232,0.5)', lw: 0.05 }), root);
    o.miniNew = block(m0[2] + 0.5, 0.42, 80, (p) => { p.line([[0.06, 0.04], [0.06, 0.38]], { stroke: C.teal, lw: 0.04 }); p.line([[0.4, 0.21], [m0[2] + 0.4, 0.21]], { stroke: C.ink, lw: 0.05 }); }, root);
    o.miniAt = [L.role[0] - rw / 2 + m0[0] + m0[2] / 2, L.role[1] + rh / 2 - m0[1]];
    // the read: out and back, dashed teal, with a travelling dot
    const arrow = (a, b) => { const vx = L.vertical, len = vx ? Math.abs(b[1] - a[1]) : Math.abs(b[0] - a[0]), fwd = vx ? b[1] > a[1] : b[0] > a[0], th = 0.5;
      const w = vx ? th : len, h = vx ? len : th;
      const m = block(w, h, K, (p) => {
        if (!vx) { const y = th / 2, x0 = fwd ? 0.05 : len - 0.05, x1 = fwd ? len - 0.08 : 0.08, d = fwd ? -1 : 1;
          p.line([[x0, y], [x1 + d * 0.06, y]], { stroke: C.teal, lw: 0.05, dash: [0.16, 0.11] }); p.line([[x1 + d * 0.22, y - 0.16], [x1, y], [x1 + d * 0.22, y + 0.16]], { stroke: C.teal, lw: 0.05 }); }
        else { const x = th / 2, y0 = fwd ? len - 0.05 : 0.05, y1 = fwd ? 0.08 : len - 0.08, d = fwd ? 1 : -1;
          p.line([[x, y0], [x, y1 + d * 0.06]], { stroke: C.teal, lw: 0.05, dash: [0.16, 0.11] }); p.line([[x - 0.16, y1 + d * 0.22], [x, y1], [x + 0.16, y1 + d * 0.22]], { stroke: C.teal, lw: 0.05 }); }
      }, root);
      m.userData.at = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; m.userData.side = vx ? (fwd ? 'b' : 't') : (fwd ? 'l' : 'r'); m.userData.a = a; m.userData.b = b; return m; };
    o.out = arrow(...L.out); o.back = arrow(...L.back);
    o.dot = block(0.3, 0.3, 80, (p) => p.circle(0.15, 0.15, 0.1, { fill: C.teal }), root);
    // ticks and labels
    const tick = (s) => block(0.5 * s, 0.42 * s, K, (p) => p.line([[0.06 * s, 0.22 * s], [0.18 * s, 0.34 * s], [0.44 * s, 0.07 * s]], { stroke: C.teal, lw: 0.06 }), root);
    const lw = measure(P.reread, 0.5, { weight: 600 });
    o.label = block(lw + 0.8, 0.7, K, (p) => { p.text(P.reread, 0.05, 0.35, { size: 0.5, weight: 600, color: C.teal }); p.line([[lw + 0.25, 0.37], [lw + 0.37, 0.49], [lw + 0.63, 0.22]], { stroke: C.teal, lw: 0.06 }); }, root);
    o.nowTick = tick(1.1);
    // the result line, wrapped in portrait
    const lines = L.wrap ? (() => { const i = P.result.indexOf(' ('); return i > 0 ? [P.result.slice(0, i), P.result.slice(i + 1)] : [P.result]; })() : [P.result];
    const rs = 0.36, rwid = Math.max(...lines.map((s) => measure(s, rs))) + 0.8, rht = 0.55 * lines.length + 0.1;
    o.result = block(rwid, rht, K, (p) => { p.line([[0.06, 0.3], [0.17, 0.41], [0.42, 0.15]], { stroke: C.teal, lw: 0.06 }); lines.forEach((s, i) => p.text(s, 0.62, 0.3 + i * 0.55, { size: rs })); }, root);
    return o;
  };
  const sets = { land: build(false), port: build(true) };

  // ---- frame overlay: badge top left, 'synthetic data' top right (pixels at 720p, scaled); copied from dd-door ----
  const over = new THREE.Scene(), ocam = new THREE.OrthographicCamera(0, 1280, 720, 0, -1, 1);
  const otex = (w, h, draw) => plane(texOf(w, h, 2, draw), w, h, over);
  const badge = otex(184, 46, (p, w, h) => { p.rr(2, 2, w - 4, h - 4, 21, { stroke: C.teal, lw: 2.5, dash: [9, 6], fill: 'rgba(11,20,32,0.7)' }); p.text(P.badge, w / 2, h / 2 + 1, { size: 25, weight: 600, align: 'center', color: C.teal }); });
  const corner = otex(240, 46, (p, w, h) => p.text(P.corner, w - 2, h / 2 + 1, { size: 26, weight: 600, align: 'right', color: C.teal }));

  // ---- one continuous camera: in to the panes, wider for the read, back in for the landing ----
  const KEYS = [[0, 'wide'], [T.zoom[0], 'wide'], [T.zoom[1], 'pane'], [T.readCam[0], 'pane'], [T.readCam[1], 'read'], [T.backCam[0], 'read'], [T.backCam[1], 'pane']];
  // The box sits between the badge row (top) and the caption band (bottom 15%).
  const band = (w, h) => { const top = 0.05 * h + 56 * Math.min(w, h) / 720; return [top, 0.8 * h - top]; }; // bottom 20% clear: captions sit at 78%
  const fit = (b, w, h) => Math.min((w * 0.9) / b[2], band(w, h)[1] / b[3]);

  function draw(t, w, h) {
    const portrait = h > w, o = portrait ? sets.port : sets.land, L = o.L;
    sets.land.root.visible = !portrait; sets.port.root.visible = portrait;
    let i = 0; while (i < KEYS.length - 1 && t >= KEYS[i + 1][0]) i++;
    const [ta, sa] = KEYS[i], [tb, sb] = KEYS[Math.min(i + 1, KEYS.length - 1)], k = tb > ta ? cubic((t - ta) / (tb - ta)) : 0;
    const A = L.shots[sa], B = L.shots[sb], ppu = Math.exp(mix(Math.log(fit(A, w, h)), Math.log(fit(B, w, h)), k));
    const cx = mix(A[0], B[0], k), [bt, bh2] = band(w, h), cy = mix(A[1], B[1], k) + (bt + bh2 / 2 - h / 2) / ppu, Wv = w / ppu, Hv = h / ppu;
    camera.left = cx - Wv / 2; camera.right = cx + Wv / 2; camera.top = cy + Hv / 2; camera.bottom = cy - Hv / 2; camera.updateProjectionMatrix();
    bgU.uRes.value.set(w, h); bgU.uCam.value.set(cx, cy); bgU.uPx.value = ppu; bgU.uRef.value = fit(L.shots.wide, w, h);
    const F = {}; for (const tg of Object.keys(FOCUS.wide)) F[tg] = mix(FOCUS[sa][tg], FOCUS[sb][tg], k);

    // window, title, panes
    const [wx, wy, , wh] = L.win; show(o.win, wx, wy, F.chrome); show(o.bar, wx, wy + wh / 2 + 0.1 - 0.5, F.chrome * F.bar);
    show(o.header, L.header[0] + o.headerW / 2, L.header[1], F.chrome);
    const settle = win(t, T.settle, 0.4), roleT = win(t, T.roleTakes, 0.4);
    const paneF = [F.now, F.after * (1 - 0.55 * settle)], codeF = [F.now * F.code, paneF[1] * F.code];
    o.panes.forEach((m, j) => show(m, L.panes[j][0], L.panes[j][1], paneF[j]));
    const rowAt = (j, r) => { const [px, py] = L.panes[j]; return [px - PW / 2 + 0.6 + RW / 2, py + PH / 2 - 1.42 - r * LH]; };
    const glyphX = (j) => L.panes[j][0] - PW / 2 + 0.34;
    // context rows draw on, both panes together
    o.rows.forEach((pair, r) => { if (!pair) return; const kr = win(t, T.rows + T.rowStep * r, T.rowDur);
      pair.forEach((m, j) => { const [x, y] = rowAt(j, r); wipe(m, x, y, codeF[j], kr); }); });
    // the removed line: drawn with the rest, then struck, dimmed to 45%, "-"; gone once the new line lands
    const kRem = win(t, T.rows + T.rowStep * changeRow, T.rowDur), kS = win(t, T.strike, 0.5), gone = 1 - win(t, T.fly + 0.1, 0.35);
    { const [x, y] = rowAt(0, changeRow); wipe(o.removed, x, y, codeF[0] * mix(1, 0.45, kS) * gone, kRem);
      wipe(o.strike, x - RW / 2 + o.strikeX, y - 0.01, codeF[0] * gone, kS); show(o.minus, glyphX(0), y, codeF[0] * win(t, T.strike, 0.25) * gone); }
    // the added line: rule grows, band, "+", the text draws on
    const placeAdd = (a, x, y, op, kRule, kText, plusOp, bandOp, s = 1) => {
      wipe(a.rule, x - RW / 2 - 0.62 + 0.06, y, op, kRule, 't'); show(a.band, x - RW / 2 - 0.5 + (PW - 0.2) / 2, y, op * bandOp);
      show(a.plus, x - RW / 2 - 0.26, y, op * plusOp); wipe(a.text, x, y, op, kText); };
    { const [x, y] = rowAt(1, changeRow), kR = win(t, T.added, 0.3);
      placeAdd(o.add, x, y, codeF[1], kR, win(t, T.added + 0.15, 0.6), lin(t, T.added, 0.2), kR); }
    // the landing: a copy of the new line crosses into Now and becomes the state
    { const kf = cubic(lin(t, T.fly, T.flyDur)), [x0, y0] = rowAt(1, changeRow), [x1, y1] = rowAt(0, changeRow);
      const arc = Math.sin(Math.PI * kf) * (portrait ? 0.9 : 0), x = mix(x0, x1, kf) + (portrait ? arc : 0), y = mix(y0, y1, kf) + (portrait ? 0 : arc);
      const op = t >= T.fly ? codeF[0] * clamp(lin(t, T.fly, 0.08) + 0) : 0, done = win(t, T.settle, 0.4);
      placeAdd(o.fly, x, y, op, 1, 1, 1 - done, 1 - 0.4 * done); }
    // Approve: the cursor arrives, presses; the button rests once the change has landed
    const [bx, by] = L.button, press = lin(t, T.press, 0.08) * (1 - lin(t, T.release, 0.15)) , held = lin(t, T.press, 0.08) * (1 - win(t, T.settle, 0.4));
    const btnGone = L.btnGoes ? 1 - win(t, T.result - 0.4, 0.4) : 1;
    show(o.btn, bx, by, F.btn * btnGone * (1 - 0.6 * settle) * win(t, T.rows, 0.4), 1 - 0.04 * press); show(o.btnLit, bx, by, F.btn * held, 1 - 0.04 * press);
    const kc = cubic(lin(t, T.cursorIn, T.cursorAt - T.cursorIn)), [c0, c1] = L.cursor, cOp = lin(t, T.cursorIn, 0.2) * (1 - lin(t, T.readCam[0] + 0.2, 0.4));
    show(o.cursor, mix(c0[0], c1[0], kc) + 0.31, mix(c0[1], c1[1], kc) - 0.43, cOp * F.btn, 1 - 0.1 * press);
    const kr = lin(t, T.press, 0.55); show(o.ripple, c1[0], c1[1], kr > 0 && kr < 1 ? 0.6 * (1 - kr) * F.btn : 0, 0.3 + 0.9 * kr);
    // the freeze: Now is what you were shown; the role is read again, out and back
    show(o.nowRing, L.panes[0][0], L.panes[0][1], win(t, T.readCam[0] + 0.2, 0.4) * (1 - win(t, T.backCam[0] + 0.3, 0.4)) * F.now);
    const match = clamp(1 - Math.abs(t - (T.back + T.backDur + 0.2)) / 0.45); show(o.nowFill, L.panes[0][0], L.panes[0][1], match * F.now);
    const [rx, ry] = L.role, roleOp = F.role;
    show(o.role, rx, ry, roleOp);
    const lit = Math.max(clamp(1 - Math.abs(t - (T.out + T.outDur + 0.15)) / 0.45), clamp(1 - Math.abs(t - (T.roleTakes + 0.2)) / 0.5));
    show(o.roleLit, rx, ry, lit * roleOp);
    show(o.miniOld, o.miniAt[0], o.miniAt[1], roleOp * (1 - roleT));
    show(o.miniNew, o.miniAt[0] + 0.15, o.miniAt[1], roleOp * roleT);
    const readOp = F.read * (1 - win(t, T.backCam[0] + 0.5, 0.5));
    const ko = win(t, T.out, T.outDur), kb = win(t, T.back, T.backDur);
    wipe(o.out, ...o.out.userData.at, readOp, ko, o.out.userData.side); wipe(o.back, ...o.back.userData.at, readOp, kb, o.back.userData.side);
    const dotAt = (m, kk) => [mix(m.userData.a[0], m.userData.b[0], kk), mix(m.userData.a[1], m.userData.b[1], kk)];
    const onOut = t > T.out && t < T.out + T.outDur, onBack = t > T.back && t < T.back + T.backDur;
    if (onOut) show(o.dot, ...dotAt(o.out, ko), readOp); else if (onBack) show(o.dot, ...dotAt(o.back, kb), readOp); else o.dot.visible = false;
    show(o.label, L.label[0], L.label[1], readOp * win(t, T.label, 0.35), mix(0.92, 1, outBack(lin(t, T.label, 0.4))));
    // the tick and the result
    const kt = lin(t, T.tick, 0.3); const nx = L.panes[0][0] - PW / 2 + 0.45 + o.titleW[0] + 0.45, ny = L.panes[0][1] + PH / 2 - 0.5;
    wipe(o.nowTick, nx, ny, F.now * (kt > 0 ? 1 : 0), kt, 'l');
    const [qx, qy] = L.result; wipe(o.result, qx + o.result.userData.w / 2, qy - (o.result.userData.h - 0.65) / 2, F.chrome * lin(t, T.result, 0.15), win(t, T.result, 0.6));

    renderer.setViewport(0, 0, w, h); renderer.clear(); renderer.render(scene, camera);
    ocam.right = w; ocam.top = h; ocam.updateProjectionMatrix();
    const s = Math.min(w, h) / 720, mx = 0.05 * w, my = 0.05 * h;
    badge.scale.set(184 * s, 46 * s, 1); corner.scale.set(240 * s, 46 * s, 1);
    badge.position.set(mx + 92 * s, h - my - 23 * s, 0); corner.position.set(w - mx - 120 * s, h - my - 23 * s, 0);
    renderer.render(over, ocam);
  }

  return {
    render(t, w, h) { draw(reduced ? T.still : clamp(t, 0, T.end), w, h); },
    dispose() { for (const x of trash) x.dispose(); renderer.dispose(); },
  };
}
