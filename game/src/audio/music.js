// A slow generative loop per scene (soft sine arpeggios over a sea-wash bed). Notes are scheduled just ahead of the audio clock.
import { tone, noise, now, ready } from './synth.js';

const MODES = {
  quay: [220, 261.6, 329.6, 392, 329.6, 261.6, 293.7, 349.2],
  netRack: [196, 246.9, 293.7, 392, 293.7, 246.9, 220, 329.6],
  boatShed: [174.6, 220, 261.6, 349.2, 261.6, 220, 196, 293.7],
  lampRoom: [261.6, 329.6, 392, 523.3, 392, 329.6, 349.2, 440],
};
let scene = 'quay', next = 0, idx = 0, wash = null, washAt = 0;

export const setMusicScene = (id) => { scene = id; idx = 0; };

export function tickMusic() {
  if (!ready()) return;
  const t = now();
  if (!wash) { wash = true; washAt = t; }
  if (t > washAt) { noise(5.5, 0.05, 420, 0.6, 'lowpass', 0); washAt = t + 5; }
  if (t < next) return;
  const mode = MODES[scene] || MODES.quay;
  tone(mode[idx % mode.length], 1.6, 'sine', 0.05);
  if (idx % 4 === 0) tone(mode[0] / 2, 3, 'triangle', 0.045);
  idx++;
  next = t + 0.62;
}
