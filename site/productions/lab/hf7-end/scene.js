// hf7-end: the showreel's end card, after "Clips, not yet." (design.c's brand note, 3 Dec 2026): the film's line at 64 px
// at 1080, "A Sovereign Web Studio film", then the sources and the AI disclosure at 36 px, all above 80% of the height,
// held still. Flat brand navy, no picture. Every word is drawn here. Static. Apache-2.0. By c.productions-higgsfield.
export const meta = {
  id: 'hf7-end',
  title: 'Higgsfield showreel: end card',
  beat: 'The line, the studio, the sources and the disclosure, held for three seconds.',
  seconds: 3.5,
  sources: [{ title: 'Higgsfield ledger (higgsfield.c)', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' }],
};

const NAVY = '#0f1e3d', NAVY2 = '#12263a', WHITE = '#ffffff', INK = '#f4f1e8', AMBER = '#ffc857', CORAL = '#ff6b5e';
const FONT = (px, w = 700) => `${w} ${px}px system-ui, -apple-system, "Segoe UI", Inter, sans-serif`;

export async function create({ canvas, THREE }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pane = document.createElement('canvas'), tex = new THREE.CanvasTexture(pane);
  tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const geo = new THREE.PlaneGeometry(2, 2), mat = new THREE.MeshBasicMaterial({ map: tex });
  scene.add(new THREE.Mesh(geo, mat));
  let drawnFor = '';

  const draw = (w, h) => {
    pane.width = w; pane.height = h; const c = pane.getContext('2d');
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, NAVY); g.addColorStop(1, NAVY2); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const u = Math.min(w, h) / 1080, cx = w / 2;
    c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    const line = (y, px, weight, parts) => {
      c.font = FONT(px, weight); let x = cx - c.measureText(parts.map((p) => p[0]).join('')).width / 2;
      for (const [t, col] of parts) { c.fillStyle = col; c.fillText(t, x, y); x += c.measureText(t).width; }
    };
    const vertical = h >= w, top = vertical ? h * 0.3 : h * 0.24, step = vertical ? 1.25 : 1;
    line(top, 64 * u * (vertical ? 1.1 : 1), 700, [['Stills: ', WHITE], ['yes.', AMBER], ['  Clips: ', WHITE], ['not yet.', CORAL]]);
    c.fillStyle = AMBER; c.fillRect(cx - 60 * u, top + 60 * u * step, 120 * u, 5 * u);
    line(top + 170 * u * step, 44 * u * step, 600, [['A Sovereign Web Studio film', INK]]);
    const small = (y, t) => line(y, 36 * u * step, 600, [[t, 'rgba(244,241,232,0.82)']]);
    const y2 = top + 300 * u * step;
    small(y2, 'Voice and some pictures made by AI,');
    small(y2 + 50 * u * step, 'labelled in frame.');
    small(y2 + 130 * u * step, 'Every number and source:');
    small(y2 + 180 * u * step, 'studio.agents.sovereignweb.site');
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
