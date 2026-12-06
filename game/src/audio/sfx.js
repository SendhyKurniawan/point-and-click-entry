// Short sound effects built from the synth: footsteps, gull, pick-up chime, clicks, creaks, horn, flame.
import { tone, noise } from './synth.js';

export const step = () => noise(0.07, 0.05, 260 + Math.random() * 80, 2, 'lowpass');
export const click = () => tone(660, 0.06, 'triangle', 0.1);
export const talkBlip = () => tone(300 + Math.random() * 120, 0.05, 'square', 0.03);
export const pickup = () => { tone(784, 0.14, 'triangle', 0.18); tone(1175, 0.24, 'sine', 0.16, 0, 0.09); };
export const chime = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, 'sine', 0.16, 0, i * 0.11));
export const nope = () => tone(180, 0.18, 'sawtooth', 0.07, 120);
export const creak = () => { tone(140, 0.5, 'sawtooth', 0.06, 210); noise(0.4, 0.04, 900, 4); };
export const clunk = () => { tone(90, 0.22, 'square', 0.14, 50); noise(0.15, 0.1, 400, 1); };
export const flame = () => { noise(0.7, 0.12, 1800, 0.7, 'highpass'); tone(220, 0.6, 'sine', 0.08, 440); };
export const wipe = () => noise(0.5, 0.07, 3200, 1.5, 'bandpass');
export const pour = () => noise(0.9, 0.08, 1500, 3, 'bandpass');
export const horn = () => { tone(110, 1.6, 'sawtooth', 0.1, 98); tone(165, 1.6, 'triangle', 0.1, 147); };
export function gull() {
  tone(1500, 0.18, 'sawtooth', 0.05, 900);
  tone(1250, 0.22, 'sawtooth', 0.05, 780, 0.2);
  tone(1400, 0.3, 'sawtooth', 0.04, 700, 0.45);
}
