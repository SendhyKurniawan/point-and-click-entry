// Short sound effects built from the synth: footsteps, door, creaks, music box, hum, paper, pick-up chime.
import { tone, noise } from './synth.js';

let n = 0;
export const step = () => noise(0.09, 0.06, 200 + ((n++ * 37) % 60), 2, 'lowpass');
export const click = () => tone(520, 0.06, 'triangle', 0.08);
export const talkBlip = () => tone(300 + ((n++ * 53) % 120), 0.05, 'square', 0.03);
export const pickup = () => { tone(660, 0.16, 'triangle', 0.14); tone(988, 0.3, 'sine', 0.12, 0, 0.1); };
export const chime = () => [440, 523, 659, 880].forEach((f, i) => tone(f, 0.9, 'sine', 0.12, 0, i * 0.22));
export const nope = () => { tone(150, 0.3, 'sawtooth', 0.06, 90); noise(0.3, 0.05, 700, 2); };
export const creak = () => { tone(110, 0.8, 'sawtooth', 0.045, 190); noise(0.6, 0.035, 700, 5); };
export const clunk = () => { tone(80, 0.3, 'square', 0.14, 45); noise(0.2, 0.09, 350, 1); };
export const paper = () => noise(0.35, 0.05, 4200, 1.2, 'bandpass');
export const hum = () => [330, 392, 370, 294].forEach((f, i) => tone(f, 0.9, 'sine', 0.07, f * 0.99, i * 0.7));

/** The music box tune: eight notes of a minor-key lullaby, a plink with a glassy overtone each. */
export const TUNE = [659, 784, 740, 659, 587, 659, 523, 494];
export function musicBox(vol = 0.1) {
  TUNE.forEach((f, i) => { tone(f, 1.4, 'triangle', vol, 0, i * 0.42); tone(f * 2, 0.5, 'sine', vol * 0.35, 0, i * 0.42); });
}
