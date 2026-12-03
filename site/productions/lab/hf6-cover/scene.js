// hf6-cover: the showreel's cover, full frame (Dinis Cruz, 3 Dec 2026: no video inside a video), complete at t = 0 (Dinis Cruz's cover rule). design.c's spec via creative-director,
// 29 Nov 2026: flat brand navy, the headline across the top third ("yes" amber), then two labelled squares: the best
// usable still (SR-15, amber frame) and one frame of a clip that failed on its own merits (SR-06, desaturated, no frame).
// Costs from higgsfield.c's ledger: SR-15 1.5 credits, SR-06 14 credits. Every word is drawn here, never taken from a
// picture. Static: render(t) draws the same frame for every t. Apache-2.0. By c.productions-higgsfield.
export const meta = {
  id: 'hf6-cover',
  title: 'Higgsfield showreel: cover',
  beat: 'The payoff at t = 0: "Stills: yes. Clips: not yet." over one usable still and one failed clip.',
  seconds: 3,
  sources: [{ title: 'Higgsfield ledger (higgsfield.c): SR-15, SR-06', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' }],
};

const WHITE = '#ffffff', AMBER = '#ffc857', CORAL = '#ff6b5e';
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

  // a crop of a picture to fill a rectangle (cover fit), with an optional grade (saturation, brightness)
  const fill = (c, img, x, y, w, h, sat = 1, bright = 1) => {
    const k = Math.max(w / img.width, h / img.height), sw = w / k, sh = h / k, sx = (img.width - sw) / 2, sy = (img.height - sh) / 2;
    c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    if (sat < 1) { c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = 1 - sat; c.fillStyle = '#808080'; c.fillRect(x, y, w, h); c.restore(); }
    if (bright < 1) { c.save(); c.globalAlpha = 1 - bright; c.fillStyle = '#000000'; c.fillRect(x, y, w, h); c.restore(); }
  };
  const pill = (c, text, x, y, px) => { // y is the pill's bottom
    c.font = FONT(px); const pad = px * 0.45, w = c.measureText(text).width + pad * 2, h = px * 1.5;
    c.fillStyle = 'rgba(15,30,61,0.85)'; c.beginPath(); c.roundRect(x, y - h, w, h, h / 2); c.fill();
    c.fillStyle = WHITE; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(text, x + pad, y - h / 2);
  };
  const shade = (c, x, y, w, h, down) => { // a dark gradient so words read on the picture
    const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(down ? 0 : 1, 'rgba(15,30,61,0.92)'); g.addColorStop(down ? 1 : 0, 'rgba(15,30,61,0)');
    c.fillStyle = g; c.fillRect(x, y, w, h);
  };
  const cost = (c, x, y, u, main, sub, subColour) => {
    c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.save(); c.shadowColor = 'rgba(0,0,0,0.85)'; c.shadowBlur = 18 * u;
    c.font = FONT(64 * u); c.fillStyle = WHITE; c.fillText(main, x, y);
    if (sub) { c.font = FONT(40 * u); c.fillStyle = subColour; c.fillText(sub, x, y + 52 * u); }
    c.restore();
  };
  const headline = (c, cx, y, px) => {
    c.font = FONT(px); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    const l1a = 'Stills: ', l1b = 'yes.', w1 = c.measureText(l1a + l1b).width, x1 = cx - w1 / 2;
    c.fillStyle = WHITE; c.fillText(l1a, x1, y); c.fillStyle = AMBER; c.fillText(l1b, x1 + c.measureText(l1a).width, y);
    const l2 = 'Clips: not yet.'; c.fillStyle = WHITE; c.fillText(l2, cx - c.measureText(l2).width / 2, y + px * 1.05);
  };

  const draw = (w, h) => {
    pane.width = w; pane.height = h; const c = pane.getContext('2d');
    const wrapText = (text, x, y, maxW, px, lh, colour) => { // centred, word-wrapped
      c.font = FONT(px); c.fillStyle = colour; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      const words = text.split(' '); let line = '', yy = y;
      for (const wd of words) { const tryL = line ? line + ' ' + wd : wd; if (c.measureText(tryL).width > maxW && line) { c.fillText(line, x, yy); line = wd; yy += lh; } else line = tryL; }
      c.fillText(line, x, yy); c.textAlign = 'left';
    };
    const DATE = '29 November 2026 \u00b7 the studio\u2019s first experiment with Higgsfield'; // landscape: one line
    const Q = 'What can AI add to films drawn in code, and at what cost?'; // the story editor's words, 3 Dec
    const band = (y0, y1, x0, x1) => { c.fillStyle = 'rgba(15,30,61,0.88)'; c.fillRect(x0, y0, x1 - x0, y1 - y0); };
    if (h >= w) { // vertical: still fills the top half, the failed clip the bottom half, edge to edge (1080x1920 units)
      const u = w / 1080, half = h / 2;
      fill(c, still, 0, 0, w, half); fill(c, clip, 0, half, w, h - half, 0.35, 0.75);
      shade(c, 0, 0, w, 800 * u, true);
      // everything starts below 15% of the height: the 4:5 grid crop keeps about 15% to 85% (creative-director)
      wrapText('29 November 2026', w / 2, 340 * u, 960 * u, 38 * u, 48 * u, AMBER);
      wrapText('The studio\u2019s first experiment with Higgsfield', w / 2, 392 * u, 960 * u, 38 * u, 48 * u, AMBER);
      wrapText(Q, w / 2, 500 * u, 900 * u, 68 * u, 80 * u, WHITE);
      pill(c, 'Image made by AI', 40 * u, half - 230 * u, 34 * u); cost(c, 40 * u, half - 150 * u, u, 'Still: 1.5 credits', '', AMBER);
      band(half - 120 * u, half + 120 * u, 0, w); c.fillStyle = AMBER; c.fillRect(0, half - 120 * u, w, 5 * u);
      headline(c, w / 2, half - 18 * u, 100 * u);
      pill(c, 'Video made by AI', 40 * u, half + 210 * u, 34 * u); cost(c, 40 * u, half + 290 * u, u, 'Clip: 14 credits', 'not usable', CORAL);
    } else { // landscape: still on the left half, failed clip on the right half
      const u = h / 1080, half = w / 2;
      fill(c, still, 0, 0, half, h); fill(c, clip, half, 0, w - half, h, 0.35, 0.75);
      c.fillStyle = AMBER; c.fillRect(half - 3 * u, 0, 6 * u, h);
      shade(c, 0, 0, w, h * 0.42, true);
      wrapText(DATE, w / 2, 80 * u, 1500 * u, 34 * u, 44 * u, AMBER);
      wrapText(Q, w / 2, 160 * u, 1500 * u, 56 * u, 66 * u, WHITE);
      band(300 * u, 540 * u, 0, w); headline(c, w / 2, 400 * u, 92 * u);
      pill(c, 'Image made by AI', 40 * u, h * 0.66, 32 * u); cost(c, 40 * u, h * 0.66 + 80 * u, u, 'Still: 1.5 credits', '', AMBER);
      pill(c, 'Video made by AI', half + 40 * u, h * 0.66, 32 * u); cost(c, half + 40 * u, h * 0.66 + 80 * u, u, 'Clip: 14 credits', 'not usable', CORAL);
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
