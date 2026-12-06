// Colours of Saltmere: teal and indigo dusk, with warm lamp orange as the only hot accent.
export const C = {
  ink: '#08101e', night: '#0f1c38', indigo: '#1d2f5c', teal: '#2a6a78', deepTeal: '#123844', mist: '#b4d6dc',
  lamp: '#ffb347', ember: '#ff7a2f', cream: '#f8e9c4', rust: '#b9532e', brass: '#e0a83e', gull: '#eef4f6',
  moss: '#4c7a5a', wood: '#6a4630', deepWood: '#3a2418', skin: '#f2d3b0', sea: '#10304a',
};

/** Hex colour plus alpha to an rgba() string, so gradients fade to the same hue instead of through black. */
export function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
