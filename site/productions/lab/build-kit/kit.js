// Shared helpers for the build-* lab scenes of the film "We use AI to write the film, not to be the film". Plain 2D
// canvas drawing in the lab's house look, and a loader that runs a real lab scene on its own small off-screen canvas so
// it can be shown inside a frame, as what it is. Nothing here reads a clock or Math.random. Apache-2.0. By c.productions-build.
export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
export const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';
export const INK = '#f4f1e8', DIM = 'rgba(244,241,232,0.62)', AMBER = '#ffc857', TEAL = '#5fd0c5', CORAL = '#ff6b5e';
export const AMB = '255,200,87', TEA = '95,208,197';
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const win = (t, a, b) => sstep((t - a) / (b - a));
export function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const fmt = (n) => Math.round(n).toLocaleString('en-GB');

// the 2D context of the scene's own canvas, sized on every render (a change of size is a fresh start in that size)
export function ctx2d(canvas) { const x = canvas.getContext('2d'); return (w, h) => { if (canvas.width !== w) canvas.width = w; if (canvas.height !== h) canvas.height = h; x.setTransform(1, 0, 0, 1, 0, 0); return x; }; }

export function backdrop(x, w, h, gx = w * 0.5, gy = h * 0.35) {
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b1420'); g.addColorStop(0.55, '#12263a'); g.addColorStop(1, '#0d1a29');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  const r = x.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.6); r.addColorStop(0, 'rgba(255,200,87,0.08)'); r.addColorStop(1, 'rgba(255,200,87,0)');
  x.fillStyle = r; x.fillRect(0, 0, w, h);
}
export function glow(x, px, py, rgb, a, r) {
  if (a <= 0.01 || r <= 0) return;
  const g = x.createRadialGradient(px, py, 0, px, py, r * 3.2);
  g.addColorStop(0, `rgba(255,250,240,${a})`); g.addColorStop(0.16, `rgba(${rgb},${a})`); g.addColorStop(0.4, `rgba(${rgb},${0.28 * a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.fillRect(px - r * 3.2, py - r * 3.2, r * 6.4, r * 6.4);
}
export function rrect(x, px, py, w, h, r) { x.beginPath(); x.roundRect(px, py, w, h, r); }
// a picture in a frame: a thin border in rgb, a soft shadow; src is any canvas, drawn to cover the frame
export function framed(x, src, px, py, w, h, { rgb = TEA, a = 1, r = 10, crop = null } = {}) {
  if (a <= 0.01) return;
  x.save(); x.globalAlpha = a; x.shadowColor = 'rgba(0,0,0,0.55)'; x.shadowBlur = 24; x.fillStyle = '#081019'; rrect(x, px, py, w, h, r); x.fill(); x.shadowBlur = 0;
  x.save(); rrect(x, px, py, w, h, r); x.clip();
  if (src) { const [sx, sy, sw, sh] = crop || cover(src.width, src.height, w, h); x.drawImage(src, sx, sy, sw, sh, px, py, w, h); }
  x.restore(); x.lineWidth = Math.max(1.5, w / 300); x.strokeStyle = `rgba(${rgb},0.85)`; rrect(x, px, py, w, h, r); x.stroke(); x.restore();
}
export function cover(sw, sh, w, h) { const k = Math.max(w / sw, h / sh), cw = w / k, ch = h / k; return [(sw - cw) / 2, (sh - ch) / 2, cw, ch]; }
export function text(x, s, px, py, { size = 20, weight = 600, color = INK, align = 'left', a = 1, mono = false, base = 'alphabetic' } = {}) {
  if (a <= 0.01) return; x.save(); x.globalAlpha *= a; x.font = `${weight} ${size}px ${mono ? MONO : FONT}`; x.fillStyle = color; x.textAlign = align; x.textBaseline = base;
  x.shadowColor = 'rgba(0,0,0,0.6)'; x.shadowBlur = size * 0.2; x.fillText(s, px, py); x.restore();
}
// a real lab scene, run on its own off-screen canvas of w by h
export async function sub(id, THREE, w, h) {
  const mod = await import(`../${id}/scene.js`), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const scene = await mod.create({ canvas: cv, THREE, reduced: false });
  return { cv, w, h, seconds: mod.meta.seconds, draw(t) { scene.render(clamp(t, 0, mod.meta.seconds), w, h); return cv; }, dispose() { scene.dispose(); } };
}
