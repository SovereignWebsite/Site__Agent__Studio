// hf7-cover: the showreel's cover, complete at t = 0 (Dinis Cruz's cover rule), full frame (3 Dec 2026). v0.6 change after the
// v0.5 critic and a sceptical viewer called the split cover a cluttered dashboard: one picture edge to edge (SR-15, the best
// usable still, labelled), the date and what this is, the question, and the answer as the biggest words (design.c: the verdict is the hook).
// No costs on the cover (they come with their pictures later). Every word is drawn here, never taken from a picture.
// Static: render(t) draws the same frame for every t. Apache-2.0. By c.productions-higgsfield.
export const meta = {
  id: 'hf7-cover',
  title: 'Higgsfield showreel: cover',
  beat: 'Date, what this is, the question, and the answer at t = 0, over one usable still, full frame.',
  seconds: 3,
  sources: [{ title: 'Higgsfield ledger (higgsfield.c): SR-15', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' }],
};

const WHITE = '#ffffff', AMBER = '#ffc857', CORAL = '#ff6b5e';
const FONT = (px, w = 700) => `${w} ${px}px system-ui, -apple-system, "Segoe UI", Inter, sans-serif`;

export async function create({ canvas, THREE }) {
  const load = (f) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = new URL(`../hf-assets/${f}`, import.meta.url).href; });
  const still = await load('sr15-our-look.webp');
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
  const line = (c, cx, y, parts) => { // one centred line in several colours
    let x = cx - c.measureText(parts.map((p) => p[0]).join('')).width / 2;
    for (const [t, col] of parts) { c.fillStyle = col; c.fillText(t, x, y); x += c.measureText(t).width; }
  };
  const headline = (c, cx, y, px, twoLines) => { // the answer: "Stills: yes. Clips: not yet."
    c.font = FONT(px); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    if (twoLines) { line(c, cx, y, [['Stills: ', WHITE], ['yes.', AMBER]]); line(c, cx, y + px * 1.1, [['Clips: ', WHITE], ['not yet.', CORAL]]); }
    else line(c, cx, y, [['Stills: ', WHITE], ['yes.', AMBER], ['  Clips: ', WHITE], ['not yet.', CORAL]]);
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
    fill(c, still, 0, 0, w, h);
    if (h >= w) { // vertical (1080x1920 units); words start below 15% of the height (the 4:5 grid crop keeps about 15% to 85%)
      const u = w / 1080;
      shade(c, 0, 0, w, 1000 * u, true);
      wrapText('29 November 2026', w / 2, 330 * u, 960 * u, 40 * u, 52 * u, AMBER);
      wrapText('The studio\u2019s first experiment with Higgsfield', w / 2, 388 * u, 960 * u, 40 * u, 52 * u, AMBER);
      wrapText(Q, w / 2, 500 * u, 900 * u, 58 * u, 70 * u, WHITE);
      band(840 * u, 1170 * u, 0, w); c.fillStyle = AMBER; c.fillRect(0, 840 * u, w, 5 * u);
      wrapText('The answer', w / 2, 905 * u, 960 * u, 38 * u, 46 * u, 'rgba(255,255,255,0.75)');
      headline(c, w / 2, 1010 * u, 104 * u, true);
      pill(c, 'Image made by AI', 40 * u, 1300 * u, 36 * u);
    } else { // landscape (1920x1080 units)
      const u = h / 1080;
      shade(c, 0, 0, w, h * 0.55, true);
      wrapText(DATE, w / 2, 130 * u, 1700 * u, 38 * u, 48 * u, AMBER);
      wrapText(Q, w / 2, 220 * u, 1600 * u, 54 * u, 64 * u, WHITE);
      band(360 * u, 600 * u, 0, w); c.fillStyle = AMBER; c.fillRect(0, 360 * u, w, 5 * u);
      wrapText('The answer', w / 2, 425 * u, 1500 * u, 38 * u, 46 * u, 'rgba(255,255,255,0.75)');
      headline(c, w / 2, 545 * u, 104 * u, false);
      pill(c, 'Image made by AI', 40 * u, 780 * u, 34 * u);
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
