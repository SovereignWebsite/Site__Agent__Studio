// The not-an-ai-video film's colours, in one place, so the ground can change in one line. Apache-2.0. By c.productions-notai.
// accentText: an accent word set as text (deep amber on paper, 5.0:1). amber: only as a fill or a marker behind ink text.
// Use the marker or accent text on a frame, never both (design.c, 29 Nov). The end card is on navy whatever the ground.
// GROUND 'paper' is design.c's proposal (design.md); 'navy' is the brand note's. The creative director decides.
export const GROUND = 'paper';
const sets = {
  paper: { ground: '#f4f1e8', grid: '#c9c3b3', ink: '#0b1420', amber: '#ffc857', coral: '#b2401f', slate: '#5b6472', fillText: '#0b1420', accentText: '#8f5c00' },
  navy:  { ground: '#0f1e3d', grid: '#24365c', ink: '#f4f1e8', amber: '#ffc857', coral: '#ff6b5e', slate: '#9aa6b8', fillText: '#0b1420', accentText: '#ffc857' },
};
export const C = sets[GROUND];
export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
export const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
