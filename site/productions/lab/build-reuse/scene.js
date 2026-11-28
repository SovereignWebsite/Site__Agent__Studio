// Cheaper with every film. One shelf per production, in the order they were made, each tile a lab scene it plays (from
// the productions' own scenes.json files on 28 November 2026). The Agile Cells shelf fills last: its new tiles appear in
// place, and three tiles lift off the earlier shelves into it (the trailer and the cell from How we refresh a session,
// Snowbird from The story of Agile). Then one long bar, the player, runs under all four shelves. render(t) is a pure
// function of t. A lab scene component (see ../harness.js). Apache-2.0. By c.productions-build.
import { ctx2d, backdrop, text, glow, rrect, win, clamp, lerp, INK, DIM, AMBER, TEAL, AMB, TEA } from '../build-kit/kit.js';

export const meta = {
  id: 'build-reuse',
  title: 'Cheaper with every film',
  beat: 'Three of the Agile Cells film\'s eight scenes lift off the shelves of earlier films, and one player runs under all four productions.',
  seconds: 14,
  sources: [
    { title: 'Agile Cells v0.6, its scenes', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/agile-cells/v0.6/scenes.json' },
    { title: 'The productions list', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/productions.json' },
  ],
};
const FILMS = [
  { name: 'How we refresh a session', tiles: ['refresh-trailer', 'refresh-scroll', 'refresh-line', 'refresh-shelf', 'refresh-keys', 'refresh-saving', 'refresh-cell'] },
  { name: 'The story of Agile', tiles: ['agile-trailer', 'currents-portrait', 'royce-cascade-portrait', 'snowbird-page', 'spread', 'badge-factory', 'voices'] },
  { name: 'A galaxy of agents', tiles: [], note: 'drawn by the player alone' },
  { name: 'Agile Cells', tiles: ['cells-intro', 'snowbird-page', 'cells-sound', 'cells-grow', 'cells-grow', 'refresh-trailer', 'refresh-cell', 'cells-close'] },
];
const FROM = { 'snowbird-page': [1, 3, 'Snowbird'], 'refresh-trailer': [0, 0, 'the trailer'], 'refresh-cell': [0, 6, 'the cell'] };
const T_NEW = 2.2, T_MOVE = [4.2, 7.6], T_BAR = [8.4, 10], T_SUM = 10.6;

function tile(x, px, py, w, h, rgb, a, U, hot = 0) {
  if (a <= 0.01) return; x.save(); x.globalAlpha = a; const g = x.createLinearGradient(px, py, px, py + h); g.addColorStop(0, '#16304a'); g.addColorStop(1, '#0b1420');
  x.fillStyle = g; rrect(x, px, py, w, h, U * 0.6); x.fill(); x.strokeStyle = `rgba(${rgb},${0.55 + 0.45 * hot})`; x.lineWidth = 1.5 + hot * 1.5; x.stroke(); x.restore();
  glow(x, px + w * 0.5, py + h * 0.48, rgb, 0.45 * a, Math.min(w, h) * 0.14);
}

export async function create({ canvas, reduced }) {
  const get = ctx2d(canvas);
  function render(time, w, h) {
    const x = get(w, h), t = reduced ? 13 : clamp(time, 0, meta.seconds), P = h > w, U = Math.min(w, h) / (P ? 80 : 100);
    backdrop(x, w, h, w * 0.5, h * 0.3);
    const tw = P ? w * 0.105 : w * 0.072, gap = P ? w * 0.011 : w * 0.008, th = tw * 9 / 16, x0 = P ? w * 0.04 : w * 0.3;
    const rowY = (r) => P ? h * (0.15 + r * 0.115) : h * (0.18 + r * 0.125), tx = (i) => x0 + i * (tw + gap);
    FILMS.forEach((f, r) => {
      const y = rowY(r), a = r === 3 ? win(t, 1.4, 2.2) : win(t, 0.2 + r * 0.35, 0.8 + r * 0.35);
      text(x, f.name, P ? x0 : w * 0.04, P ? y - U * 1.3 : y + th * 0.62, { size: U * (P ? 2.2 : 2.3), weight: 700, color: r === 3 ? AMBER : INK, a });
      if (f.note) text(x, f.note, P ? x0 : x0, y + th * 0.62, { size: U * 2, color: DIM, weight: 500, a });
      x.save(); x.globalAlpha = a * 0.35; x.strokeStyle = 'rgba(244,241,232,0.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(x0, y + th + U * 0.8); x.lineTo(tx(8), y + th + U * 0.8); x.stroke(); x.restore();
      f.tiles.forEach((id, i) => {
        if (r < 3) { const hot = Object.values(FROM).some(([fr, fi]) => fr === r && fi === i) ? win(t, T_MOVE[0] - 0.8, T_MOVE[0]) : 0; tile(x, tx(i), y, tw, th, hot ? AMB : TEA, a * (1 - 0.4 * win(t, T_BAR[0], T_BAR[1]) * (1 - hot)), U, hot); return; }
        const src = FROM[id];
        if (!src) { tile(x, tx(i), y, tw, th, TEA, win(t, T_NEW + i * 0.12, T_NEW + 0.5 + i * 0.12), U); return; }
        // a reused tile: a copy lifts off its earlier shelf and lands here
        const k = Object.keys(FROM).indexOf(id), m = win(t, T_MOVE[0] + k * 0.5, T_MOVE[0] + 1.8 + k * 0.5), sx = tx(src[1]), sy = rowY(src[0]);
        const px = lerp(sx, tx(i), m), py = lerp(sy, y, m) - Math.sin(Math.PI * m) * U * 6;
        if (m > 0) tile(x, px, py, tw, th, AMB, 1, U, 1);
        else { x.save(); x.globalAlpha = 0.3 * win(t, T_NEW, T_NEW + 0.6); x.setLineDash([U * 0.6, U * 0.6]); x.strokeStyle = 'rgba(244,241,232,0.6)'; rrect(x, tx(i), y, tw, th, U * 0.6); x.stroke(); x.restore(); }
        text(x, src[2], tx(i) + tw / 2, y + th + U * 3.4, { size: U * (P ? 1.7 : 1.8), align: 'center', color: AMBER, weight: 600, a: win(t, T_MOVE[0] + 1.6 + k * 0.5, T_MOVE[0] + 2.2 + k * 0.5) });
      });
    });
    // the player, under every shelf
    const by = rowY(3) + th + U * (P ? 7 : 7.5), bw = lerp(0, tx(8) - x0 + (P ? 0 : x0 - w * 0.04), win(t, T_BAR[0], T_BAR[1])), bx = P ? x0 : w * 0.04;
    if (bw > 1) {
      for (let r = 0; r < 4; r++) { const lx = bx + bw * (0.12 + r * 0.25); x.strokeStyle = `rgba(${TEA},${0.35 * win(t, T_BAR[1] - 0.4, T_BAR[1] + 0.4)})`; x.lineWidth = 1.5; x.beginPath(); x.moveTo(lx, by); x.lineTo(lx, rowY(r) + th + U * 0.8); x.stroke(); }
      x.fillStyle = `rgba(${TEA},0.85)`; rrect(x, bx, by, bw, U * 2.6, U * 1.3); x.fill(); glow(x, bx + bw, by + U * 1.3, TEA, 0.6, U * 1.2);
      text(x, 'One player, under all four productions', bx, by + U * 7, { size: U * 2.6, weight: 700, color: TEAL, a: win(t, T_BAR[1] - 0.3, T_BAR[1] + 0.4) });
    }
    text(x, '3 of 8 scenes came from earlier films', w / 2, P ? h * 0.075 : h * 0.09, { size: U * 3.6, align: 'center', weight: 800, color: AMBER, a: win(t, T_SUM, T_SUM + 0.7) });
  }
  return { render, dispose() {} };
}
