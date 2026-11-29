// Block 5 of the Higgsfield showreel, v0.2: one generated lantern, put into one generated world and played by our code.
// The T1-2 plate is the world. 0 to 5 s: the SR-10 sprite sheet walks across its ground along a path our code lays down,
// frame = floor(t * 10) mod 16, with a pool of its own light on the ground worked into the plate's pixels by a shader.
// 5 to 10 s: it dissolves into the SR-11 model on the same spot, at the same size, turning slowly while an amber key light
// swings round it (the teal fill always opposite), so the shading on the model and its shadow on the ground both move.
// Every frame is a pure function of t; every asset is loaded once in create(). Apache-2.0. By c.productions.
import { GLTFLoader } from '../hf-assets/vendor/GLTFLoader.js';

export const meta = {
  id: 'hf2-lantern',
  title: 'A lantern in a made world',
  beat: 'Block 5: the lantern made as a sprite sheet walks across a generated plate along a path our code chooses, lit by a pool of light our code draws; then the same lantern as a 3D model turns on the same spot while our code swings the light round it.',
  seconds: 10,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): T1, SR-10, SR-11', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
    { title: 'Capability map: three.js check', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield-showreel/features.json' },
  ],
};

const INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', NAVY = '#0b1420';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const AI = 'Image made by AI', CODE = 'Drawn by code: the path and the light';
const HAND = 5;                       // the handover from sprite sheet to model
const PLATE_W = 1280, PLATE_H = 720, HORIZON = 540; // the plate's own pixels, and where its land meets the sky

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const mix = (a, b, u) => a + (b - a) * u;
const ease = (u) => { u = clamp(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };

// Where everything sits, for the two shapes of screen, in screen pixels (y down). The plate is scaled and placed so its
// amber horizon stays in frame and its ground lies above the caption band; the lantern's feet follow a path on that ground.
const layout = (w, h) => {
  const portrait = h > w, S = Math.min(w, h) / 720;
  if (portrait) return {
    portrait, S, plateS: 2.0, plateX: -1290, plateY: -380, clearY: h * 0.75,
    x0: 130, x1: 440, y0: 836, y1: 892, bend: 12, Q1: 430, // feet from (x0, y0) to (x1, y1); Q1 = the sprite cell's size at the end
  };
  return {
    portrait, S, plateS: 1.25, plateX: -160, plateY: -180, clearY: h * 0.8,
    x0: 330, x1: 740, y0: 532, y1: 556, bend: 8, Q1: 280,
  };
};

// The walk: where the feet are at t. It starts in stride and slows to a stop on the spot where the model will stand.
const walkU = (t) => Math.sin(clamp(t / (HAND - 0.15)) * Math.PI / 2);
const feetAt = (L, u) => [mix(L.x0, L.x1, u), mix(L.y0, L.y1, u) + L.bend * Math.sin(Math.PI * u)];
const cellAt = (L, fy) => L.Q1 * (0.78 + 0.22 * clamp((fy - L.y0) / (L.y1 - L.y0 + 1e-6))); // a little larger as it comes nearer

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(1); renderer.autoClear = false; renderer.setClearColor(NAVY, 1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const trash = []; const keep = (x) => { trash.push(x); return x; };
  const url = (f) => new URL(`../hf-assets/${f}`, import.meta.url).href;

  const texLoader = new THREE.TextureLoader();
  const [plateT, sheetT, gltf] = await Promise.all([
    texLoader.loadAsync(url('t1-2-plate.webp')),
    texLoader.loadAsync(url('sr10-lantern-sprite-16x1.webp')),
    new GLTFLoader().loadAsync(url('sr11-lantern.glb')),
  ]);
  keep(plateT); keep(sheetT);
  plateT.colorSpace = THREE.NoColorSpace; plateT.minFilter = THREE.LinearFilter; plateT.generateMipmaps = false; plateT.wrapS = plateT.wrapT = THREE.ClampToEdgeWrapping;
  // The sheet's clear pixels carry a grey colour; premultiplying stops that grey bleeding into a halo round the lantern.
  sheetT.colorSpace = THREE.SRGBColorSpace; sheetT.premultiplyAlpha = true; sheetT.repeat.set(1 / 16, 1);
  sheetT.minFilter = THREE.LinearFilter; sheetT.generateMipmaps = false; sheetT.needsUpdate = true;

  const ortho = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10), back = new THREE.Scene(), front = new THREE.Scene();
  const quad = keep(new THREE.PlaneGeometry(1, 1));
  const put = (m, x, y, w, h) => { m.position.set(x, -y, 0); m.scale.set(w, h, 1); };
  let order = 0; const add = (m, parent) => { m.renderOrder = order++; parent.add(m); return m; };

  // ---------- The plate, and the light our code works into it ----------
  // The plate is drawn pixel by pixel from screen position, so it can be scaled and placed for either screen. The pool of
  // light multiplies the plate's own ground (wet earth catches it), so it brightens what is there rather than painting on it.
  const plateU = {
    tPlate: { value: plateT }, uRes: { value: new THREE.Vector2(1280, 720) }, uOff: { value: new THREE.Vector2() }, uS: { value: 1 },
    uHor: { value: 500 }, uPool: { value: new THREE.Vector2() }, uPoolR: { value: new THREE.Vector2(100, 20) }, uPoolI: { value: 0 },
    uFeet: { value: new THREE.Vector2() }, uFeetR: { value: new THREE.Vector2(40, 8) }, uFeetI: { value: 0 },
  };
  const plate = add(new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({
    uniforms: plateU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `precision highp float; uniform sampler2D tPlate; uniform vec2 uRes, uOff, uPool, uPoolR, uFeet, uFeetR; uniform float uS, uHor, uPoolI, uFeetI;
      void main(){
        vec2 p=vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y);
        vec2 uv=(p-uOff)/(vec2(${PLATE_W}.0, ${PLATE_H}.0)*uS);
        vec3 c=texture2D(tPlate, vec2(clamp(uv.x,0.001,0.999), 1.0-clamp(uv.y,0.001,0.999))).rgb;
        // Below the plate's own edge (portrait only), the land runs on into the dark under the captions.
        c=mix(c, vec3(0.035,0.055,0.075), smoothstep(0.985, 1.06, uv.y));
        // The pool: an ellipse flattened by the ground's perspective, falling off softly, only below the horizon.
        vec2 d=(p-uPool)/uPoolR; float f=exp(-dot(d,d)*1.6)*smoothstep(uHor-4.0, uHor+18.0, p.y);
        vec3 warm=vec3(1.0,0.74,0.40);
        // The plate's ground is teal-tinted, so its brightness is kept and its hue taken over by the lamp's warm light.
        float lum=dot(c, vec3(0.3,0.59,0.11)); vec3 lit=warm*(lum*4.5+0.16);
        c=mix(c, c*0.4+lit, clamp(uPoolI*f,0.0,1.0));
        // Where the feet touch the ground, a little contact shade, so the walker stands on the land rather than over it.
        vec2 e=(p-uFeet)/uFeetR; c*=1.0-uFeetI*0.75*exp(-dot(e,e)*2.0);
        gl_FragColor=vec4(c,1.0);
      }`,
  }))), back);

  // The path the code lays down for the walk: a thin teal line on the ground, solid where the lantern has been, dotted ahead.
  const N_PATH = 64, pathPos = new Float32Array((N_PATH + 1) * 6), pathArc = new Float32Array((N_PATH + 1) * 2), pathIdx = [];
  for (let j = 0; j < N_PATH; j++) pathIdx.push(j * 2, j * 2 + 1, j * 2 + 2, j * 2 + 1, j * 2 + 3, j * 2 + 2);
  for (let j = 0; j <= N_PATH; j++) pathArc[j * 2] = pathArc[j * 2 + 1] = j / N_PATH;
  const pathGeo = keep(new THREE.BufferGeometry()); pathGeo.setAttribute('position', new THREE.BufferAttribute(pathPos, 3)); pathGeo.setAttribute('aS', new THREE.BufferAttribute(pathArc, 1)); pathGeo.setIndex(pathIdx);
  const pathU = { uDrawn: { value: 0 }, uWalked: { value: 0 }, uA: { value: 1 }, uLen: { value: 600 } };
  const path = add(new THREE.Mesh(pathGeo, keep(new THREE.ShaderMaterial({
    uniforms: pathU, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'attribute float aS; varying float vS; void main(){ vS=aS; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `precision highp float; varying float vS; uniform float uDrawn, uWalked, uA, uLen;
      void main(){ if(vS>uDrawn) discard; float dash=step(0.45, fract(vS*uLen/14.0)); float on=vS<uWalked?1.0:dash*0.85;
        gl_FragColor=vec4(${(0x5f / 255).toFixed(3)},${(0xd0 / 255).toFixed(3)},${(0xc5 / 255).toFixed(3)}, on*uA); }`,
  }))), back);
  const setPath = (L) => {
    const hw = 1.2 * L.S; let len = 0, prev = null;
    for (let j = 0; j <= N_PATH; j++) {
      const u = j / N_PATH, [x, y] = feetAt(L, u), [xa, ya] = feetAt(L, Math.max(0, u - 0.01)), [xb, yb] = feetAt(L, Math.min(1, u + 0.01));
      const tx = xb - xa, ty = yb - ya, tl = Math.hypot(tx, ty) || 1, nx = -ty / tl * hw, ny = tx / tl * hw;
      pathPos.set([x + nx, -(y + ny), 0, x - nx, -(y - ny), 0], j * 6); if (prev) len += Math.hypot(x - prev[0], y - prev[1]); prev = [x, y];
    }
    pathGeo.attributes.position.needsUpdate = true; pathGeo.computeBoundingSphere(); pathU.uLen.value = len;
  };
  // Where the walk ends: a small teal ring on the ground, the spot the model will stand on.
  const ringC = document.createElement('canvas'); ringC.width = 256; ringC.height = 64;
  { const g = ringC.getContext('2d'); g.strokeStyle = TEAL; g.lineWidth = 3; g.beginPath(); g.ellipse(128, 32, 124, 28, 0, 0, Math.PI * 2); g.stroke(); }
  const ringT = keep(new THREE.CanvasTexture(ringC)); ringT.colorSpace = THREE.SRGBColorSpace;
  const spot = add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: ringT, transparent: true, depthTest: false, depthWrite: false }))), back);

  // ---------- The sprite sheet lantern ----------
  const walker = add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: sheetT, transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false }))), front);

  // ---------- Words: drawn once each into small textures ----------
  const pill = (str, kind, size, parent) => {
    const SS = 2, c = document.createElement('canvas'), g = c.getContext('2d'), f = `600 ${size}px ${FONT}`; g.font = f;
    const tw = Math.ceil(g.measureText(str).width), px = Math.round(size * 0.55), py = Math.round(size * 0.3);
    const W = tw + px * 2, H = Math.ceil(size * 1.2) + py * 2; c.width = W * SS; c.height = H * SS; g.scale(SS, SS);
    g.beginPath(); g.roundRect(1, 1, W - 2, H - 2, H / 2 - 1);
    if (kind === 'ai') { g.fillStyle = INK; g.fill(); } else { g.fillStyle = 'rgba(11,20,32,0.86)'; g.fill(); g.lineWidth = 2; g.strokeStyle = TEAL; g.stroke(); }
    g.font = f; g.fillStyle = kind === 'ai' ? NAVY : TEAL; g.textBaseline = 'middle'; g.fillText(str, px, H / 2 + size * 0.04);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    const m = add(new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false }))), parent);
    return { m, w: W, h: H, at(x, y, a = 1, align = 'left', k = 1) { const ww = W * k, hh = H * k; put(m, align === 'left' ? x + ww / 2 : align === 'right' ? x - ww / 2 : x, y, ww, hh); m.material.opacity = a; m.visible = a > 0.002; } };
  };
  const plateAI = pill(AI, 'ai', 28, front), lampAI = pill(AI, 'ai', 24, front), codePill = pill(CODE, 'code', 28, front);

  // ---------- The model, its light and its shadow ----------
  const scene3 = new THREE.Scene(), cam3 = new THREE.PerspectiveCamera(24, 1, 0.1, 50), pivot = new THREE.Group(), spin = new THREE.Group();
  let tris = 0; gltf.scene.traverse((o) => { if (o.isMesh) { tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; o.castShadow = true; } });
  const bb = new THREE.Box3().setFromObject(gltf.scene), bs = bb.getSize(new THREE.Vector3()), bc = bb.getCenter(new THREE.Vector3());
  // Metalness is lowered and the colour map lets the paper glow a little from inside, so the texture reads as itself.
  const modelMats = []; gltf.scene.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) { m.transparent = true; m.metalness = 0.2; m.emissiveMap = m.map; m.emissive = new THREE.Color(0.1, 0.1, 0.1); modelMats.push(m); } });
  gltf.scene.position.sub(bc); spin.add(gltf.scene); spin.scale.setScalar(1 / bs.y); pivot.add(spin); scene3.add(pivot); // one unit tall, centred
  console.info('hf2-lantern: model check', JSON.stringify({ triangles: Math.round(tris), size: bs.toArray().map((v) => +v.toFixed(3)) }));

  const key = new THREE.DirectionalLight(AMBER, 3.4), fillL = new THREE.DirectionalLight(TEAL, 0.1), hemi = new THREE.HemisphereLight('#4a4f58', '#0b1420', 0.5);
  // The fill is kept low: at the level v0.1 used, teal on the orange texture read as green patches. The texture itself is orange.
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.002; key.shadow.normalBias = 0.01;
  Object.assign(key.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: 0.5, far: 8 }); key.shadow.camera.updateProjectionMatrix();
  scene3.add(key, key.target, fillL, fillL.target, hemi);
  const groundMat = keep(new THREE.ShadowMaterial({ opacity: 0.55, color: '#02060c' })), ground = new THREE.Mesh(keep(new THREE.PlaneGeometry(6, 6)), groundMat);
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.5; ground.receiveShadow = true; scene3.add(ground);
  // The orbit the key light runs on, drawn on the ground round the model, with the key (amber) and the fill (teal) marked.
  const R_ORBIT = 0.64, orbitPts = [];
  for (let j = 0; j <= 128; j++) { const a = j / 128 * Math.PI * 2; orbitPts.push(new THREE.Vector3(Math.sin(a) * R_ORBIT, -0.499, Math.cos(a) * R_ORBIT)); }
  const orbitMat = keep(new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.6 }));
  const orbit = new THREE.Line(keep(new THREE.BufferGeometry().setFromPoints(orbitPts)), orbitMat); scene3.add(orbit);
  const dotGeo = keep(new THREE.SphereGeometry(0.035, 20, 12));
  const keyDot = new THREE.Mesh(dotGeo, keep(new THREE.MeshBasicMaterial({ color: AMBER, transparent: true }))), fillDot = new THREE.Mesh(dotGeo, keep(new THREE.MeshBasicMaterial({ color: TEAL, transparent: true })));
  scene3.add(keyDot, fillDot);

  // The key's angle round the model (0 = from the camera side), as a function of t: from front left, across the front, round
  // to behind on the right, so the lit side of the model and its shadow both swing.
  const keyAngle = (t) => mix(-1.35, 2.25, ease(clamp((t - HAND + 0.4) / (10 - HAND + 0.2))));

  // The cell size and lantern height match: the lantern fills 0.906 of a 256 px cell, centred in it.
  const LANTERN_IN_CELL = 0.906;
  const project = (v, vx, vy, V) => { const p = v.clone().project(cam3); return [vx + (p.x * 0.5 + 0.5) * V, vy + (1 - (p.y * 0.5 + 0.5)) * V]; };

  let cw = 0, ch = 0, L = null;
  const render = (time, w, h) => {
    if (w !== cw || h !== ch) {
      cw = w; ch = h; renderer.setSize(w, h, false); ortho.right = w; ortho.bottom = -h; ortho.updateProjectionMatrix();
      L = layout(w, h); setPath(L); plateU.uRes.value.set(w, h); plateU.uOff.value.set(L.plateX, L.plateY); plateU.uS.value = L.plateS; plateU.uHor.value = L.plateY + HORIZON * L.plateS;
    }
    let t = clamp(time, 0, meta.seconds); if (reduced) t = 7.6;
    const S = L.S; put(plate, w / 2, h / 2, w, h);

    // The walk. Position, size and frame are all read off t.
    const u = walkU(t), [fx, fy] = feetAt(L, u), Q = cellAt(L, fy), cy = fy - Q * 0.47, frame = Math.floor(t * 10) % 16;
    const hand = sstep(HAND - 0.45, HAND + 0.55, t); // 0 = sprite sheet, 1 = model
    sheetT.offset.set(frame / 16, 0);
    put(walker, fx, cy, Q, Q); walker.material.opacity = 1 - hand; walker.visible = hand < 0.999;

    pathU.uDrawn.value = ease(sstep(0.0, 0.7, t)); pathU.uWalked.value = u; pathU.uA.value = mix(0.9, 0.35, sstep(HAND, HAND + 1.2, t));
    const ringA = sstep(0.3, 0.9, t) * (1 - sstep(HAND - 0.2, HAND + 0.4, t)); put(spot, L.x1, L.y1 + 2 * S, Q * 0.62, Q * 0.62 * 0.25); spot.material.opacity = 0.8 * ringA; spot.visible = ringA > 0;

    // The model's viewport: a square round the lantern, large enough for its orbit and its shadow.
    const Hl = Q * LANTERN_IN_CELL, V = Math.round(Hl * 3.4), vx = Math.round(fx - V / 2), vy = Math.round(cy - V / 2);
    const camH = 0.2, dist = V / Hl / (2 * Math.tan(cam3.fov * Math.PI / 360));
    cam3.aspect = 1; cam3.position.set(0, camH, dist); cam3.lookAt(0, 0, 0); cam3.updateProjectionMatrix(); cam3.updateMatrixWorld();

    // The light. While it walks, the pool is the lantern's own, under it. Then the light is the key: the pool slides to the
    // side the key shines from, and the model throws its shadow the other way.
    const ka = keyAngle(t); key.position.set(Math.sin(ka) * 2.4, 2.1, Math.cos(ka) * 2.4); fillL.position.set(-Math.sin(ka) * 2.4, 0.8, -Math.cos(ka) * 2.4);
    keyDot.position.set(Math.sin(ka) * R_ORBIT, -0.47, Math.cos(ka) * R_ORBIT); fillDot.position.set(-Math.sin(ka) * R_ORBIT, -0.47, -Math.cos(ka) * R_ORBIT);
    const [kx, ky] = project(new THREE.Vector3(Math.sin(ka) * 0.5, -0.5, Math.cos(ka) * 0.5), vx, vy, V);
    plateU.uPool.value.set(mix(fx, kx, hand), mix(fy + 4 * S, ky, hand)); plateU.uPoolR.value.set(Q * 0.62, Q * 0.13); plateU.uPoolI.value = sstep(0, 0.4, t) * mix(1.0, 0.9, hand);
    plateU.uFeet.value.set(fx, fy); plateU.uFeetR.value.set(Q * 0.3, Q * 0.05); plateU.uFeetI.value = 1 - hand;

    spin.rotation.y = -0.55 + (t - HAND) * 0.26;
    pivot.scale.setScalar(1); for (const m of modelMats) m.opacity = hand;
    groundMat.opacity = 0.8 * hand; orbitMat.opacity = 0.6 * sstep(HAND, HAND + 0.8, t);
    keyDot.material.opacity = fillDot.material.opacity = sstep(HAND, HAND + 0.8, t);

    // Labels: the plate's own pill bottom left above the captions; a small pill that goes with the lantern, through the change.
    const pad = 12 * S; plateAI.at(pad + 4 * S, L.clearY - pad - plateAI.h * S / 2, 1, 'left', S);
    lampAI.at(fx, cy - Hl / 2 - 18 * S, 1, 'center', S);
    codePill.at(pad + 4 * S, pad + 8 * S + codePill.h * S / 2, sstep(0.2, 0.8, t), 'left', S);

    renderer.setViewport(0, 0, w, h); renderer.clear(); renderer.render(back, ortho);
    if (hand > 0.001) { renderer.setViewport(vx, h - vy - V, V, V); renderer.clearDepth(); renderer.render(scene3, cam3); renderer.setViewport(0, 0, w, h); }
    renderer.render(front, ortho);
  };
  const dispose = () => {
    for (const x of trash) x.dispose();
    gltf.scene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); for (const m of [].concat(o.material)) { for (const v of Object.values(m)) if (v && v.isTexture) v.dispose(); m.dispose(); } } });
    key.shadow.map?.dispose(); renderer.dispose();
  };
  return { render, dispose };
}
