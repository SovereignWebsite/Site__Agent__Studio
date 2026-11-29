// hf5-cover: the showreel's cover, complete at t = 0 (Dinis Cruz's cover rule). design.c's spec via creative-director,
// 29 Nov 2026: flat brand navy, the headline across the top third ("yes" amber), then two labelled squares: the best
// usable still (SR-15, amber frame) and one frame of a clip that failed on its own merits (SR-06, desaturated, no frame).
// Costs from higgsfield.c's ledger: SR-15 1.5 credits, SR-06 14 credits. Every word is drawn here, never taken from a
// picture. Static: render(t) draws the same frame for every t. Apache-2.0. By c.productions-higgsfield.
export const meta = {
  id: 'hf5-cover',
  title: 'Higgsfield showreel: cover',
  beat: 'The payoff at t = 0: "Stills: yes. Clips: not yet." over one usable still and one failed clip.',
  seconds: 3,
  sources: [{ title: 'Higgsfield ledger (higgsfield.c): SR-15, SR-06', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' }],
};

const NAVY = '#0f1e3d', WHITE = '#ffffff', AMBER = '#ffc857';
const FONT = (px, w = 700) => `${w} ${px}px system-ui, -apple-system, "Segoe UI", Inter, sans-serif`;

export async function create({ canvas, THREE }) {
  const load = (f) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = new URL(`../hf-assets/${f}`, import.meta.url).href; });
  const [still, clip] = await Promise.all([load('sr15-our-look.webp'), load('sr06-frame.webp')]);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pane = document.createElement('canvas'), tex = new THREE.CanvasTexture(pane);
  tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const geo = new THREE.PlaneGeometry(2, 2), mat = new THREE.MeshBasicMaterial({ map: tex });
  scene.add(new THREE.Mesh(geo, mat));
  let drawnFor = '';

  // a square crop from the centre of a picture, with an optional grade (saturation, brightness)
  const square = (c, img, x, y, s, sat = 1, bright = 1) => {
    const k = Math.min(img.width, img.height), sx = (img.width - k) / 2, sy = (img.height - k) / 2;
    c.drawImage(img, sx, sy, k, k, x, y, s, s);
    if (sat < 1) { // drain colour by painting a grey over it in 'saturation' mode, then darken: works where ctx.filter does not
      c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = 1 - sat; c.fillStyle = '#808080'; c.fillRect(x, y, s, s); c.restore();
    }
    if (bright < 1) { c.save(); c.globalAlpha = 1 - bright; c.fillStyle = '#000000'; c.fillRect(x, y, s, s); c.restore(); }
  };
  const pill = (c, text, x, y, px) => {
    c.font = FONT(px); const pad = px * 0.45, w = c.measureText(text).width + pad * 2, h = px * 1.5;
    c.fillStyle = 'rgba(15,30,61,0.85)'; c.beginPath(); c.roundRect(x, y - h, w, h, h / 2); c.fill();
    c.fillStyle = WHITE; c.textBaseline = 'middle'; c.fillText(text, x + pad, y - h / 2);
  };
  const headline = (c, cx, y, px) => {
    c.font = FONT(px); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    const l1a = 'Stills: ', l1b = 'yes.', w1 = c.measureText(l1a + l1b).width, x1 = cx - w1 / 2;
    c.fillStyle = WHITE; c.fillText(l1a, x1, y); c.fillStyle = AMBER; c.fillText(l1b, x1 + c.measureText(l1a).width, y);
    const l2 = 'Clips: not yet.'; c.fillStyle = WHITE; c.fillText(l2, cx - c.measureText(l2).width / 2, y + px * 1.05);
  };
  const tile = (c, x, y, s, u, kind) => {
    if (kind === 'still') { square(c, still, x, y, s); c.strokeStyle = AMBER; c.lineWidth = 4 * u; c.strokeRect(x + 2 * u, y + 2 * u, s - 4 * u, s - 4 * u); }
    else square(c, clip, x, y, s, 0.35, 0.75);
    pill(c, kind === 'still' ? 'Image made by AI' : 'Video made by AI', x + 14 * u, y + s - 14 * u, 30 * u);
    c.font = FONT(40 * u, 600); c.fillStyle = 'rgba(255,255,255,0.8)'; c.textAlign = 'center'; c.textBaseline = 'top';
    c.fillText(kind === 'still' ? 'Still: 1.5 credits' : 'Clip: 14 credits', x + s / 2, y + s + 22 * u);
    // the ledger's own verdict, so the good-looking smoke still reads as a failure (creative-director's note)
    if (kind === 'clip') { c.fillStyle = '#ff6b5e'; c.fillText('not usable', x + s / 2, y + s + 70 * u); }
    c.textAlign = 'left';
  };

  const draw = (w, h) => {
    pane.width = w; pane.height = h; const c = pane.getContext('2d');
    c.fillStyle = NAVY; c.fillRect(0, 0, w, h);
    if (h >= w) { // vertical, design.c's 1080x1920 spec scaled to the frame
      const u = w / 1080, s = 460 * u, gap = 40 * u, x0 = (w - 2 * s - gap) / 2, top = 760 * u * (h / w) / (1920 / 1080);
      headline(c, w / 2, 560 * u * (h / w) / (1920 / 1080), 128 * u);
      tile(c, x0, top, s, u, 'still'); tile(c, x0 + s + gap, top, s, u, 'clip');
    } else { // landscape: the same parts, headline above two squares
      // design.c's note: group lower, 24 px under the headline, images inside x 352 to 928 (the 4:5 centre) at 1280 wide
      const u = h / 1080, s = 400 * u, gap = 32 * u, x0 = (w - 2 * s - gap) / 2;
      headline(c, w / 2, 260 * u, 104 * u);
      tile(c, x0, 425 * u, s, u, 'still'); tile(c, x0 + s + gap, 425 * u, s, u, 'clip');
    }
    tex.needsUpdate = true;
  };

  return {
    render(t, w, h) {
      const key = `${w}x${h}`;
      if (key !== drawnFor) { draw(w, h); drawnFor = key; }
      renderer.setSize(w, h, false); renderer.render(scene, camera);
    },
    dispose() { geo.dispose(); mat.dispose(); tex.dispose(); renderer.dispose(); },
  };
}
