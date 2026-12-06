// The mood: a low drone per room, wind at the shutters, a sparse music-box motif, and an occasional distant creak. Scheduled just ahead of the audio clock.
import { tone, noise, now, ready } from './synth.js';
import { flag } from '../story/flags.js';
import { TUNE } from './sfx.js';

const ROOT = { foyer: 55, diningRoom: 49, library: 58.3, study: 51.9 };
let scene = 'foyer', droneAt = 0, windAt = 0, noteAt = 0, idx = 0, creakAt = 0;

export const setMusicScene = (id) => { scene = id; };

export function tickMusic() {
  if (!ready()) return;
  const t = now(), root = ROOT[scene] || 55;
  if (t > droneAt) { tone(root, 9, 'sine', 0.075); tone(root * 1.5 * 1.004, 9, 'sine', 0.035); tone(root * 2.38, 9, 'sine', 0.012); droneAt = t + 8; }
  if (t > windAt) { noise(7, flag('doorShut') ? 0.025 : scene === 'foyer' ? 0.1 : 0.04, 380, 0.7, 'lowpass'); windAt = t + 6.5; }
  if (t > creakAt) { tone(95 + (idx % 3) * 14, 1.2, 'sawtooth', 0.02, 150); creakAt = t + 21 + (idx % 5); }
  if (t > noteAt) {
    const f = TUNE[idx % TUNE.length] / 2;
    tone(f, 2.4, 'triangle', 0.035); tone(f * 2, 0.8, 'sine', 0.01);
    idx++; noteAt = t + (idx % 8 === 0 ? 7 : idx % 3 ? 1.1 : 1.9);
  }
}
