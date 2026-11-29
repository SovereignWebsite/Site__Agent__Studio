// The not-an-ai-video film's colours, in one place, so the ground can change in one line. Apache-2.0. By c.productions-notai.
// GROUND 'paper' is design.c's proposal (design.md); 'navy' is the brand note's. The creative director decides.
export const GROUND = 'paper';
const sets = {
  paper: { ground: '#f4f1e8', grid: '#c9c3b3', ink: '#0b1420', amber: '#ffc857', coral: '#b2401f', slate: '#5b6472', fillText: '#0b1420' },
  navy:  { ground: '#0f1e3d', grid: '#24365c', ink: '#f4f1e8', amber: '#ffc857', coral: '#ff6b5e', slate: '#9aa6b8', fillText: '#0b1420' },
};
export const C = sets[GROUND];
export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
export const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
