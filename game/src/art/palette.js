// Colours of Marrowgate: blue-black dark with a legible ambient floor, one warm lantern amber, and pale ghost teal.
export const C = {
  ink: '#05080f', night: '#0a1226', indigo: '#1c2c52', slate: '#3a4f78', teal: '#7fe3d2', deepTeal: '#164a52', mist: '#a9c7d6',
  lamp: '#ffb347', ember: '#ff7a2f', cream: '#f4e6c8', brass: '#d9a23c', paper: '#e9dcb8', velvet: '#6a2a3e',
  wood: '#5a3a2a', deepWood: '#2a1a14', skin: '#ecd0b0', ghost: '#c7f5ee',
};

/** Hex colour plus alpha to an rgba() string, so gradients fade to the same hue instead of through black. */
export function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
