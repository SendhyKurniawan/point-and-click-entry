// Staged, deterministic game states for ?shot=<name>: the same code that plays the game, put in a moment worth photographing.
import { state, fx } from '../story/flags.js';
import { say, skipTypewriter } from '../ui/dialogue.js';
import { enterScene, pim } from '../engine/stage.js';
import { snapTo } from '../engine/walker.js';
import { mouse } from '../engine/input.js';

const MEMORY = { met: 1, told: 1, kind: 1, poked: 1, gullGone: 1, hasSpecs: 1, gaveSpecs: 1, hasKey: 1 };

const SHOTS = {
  cover: {
    scene: 'quay', from: 'start', at: [345, 660], face: 1, flags: { ...MEMORY, gotSprat: 1 }, inv: ['pole', 'key', 'sprat'], held: null,
    mouse: [1010, 540], line: ['odile', 'You again. The one who pokes gulls and returns spectacles. I am still deciding which.'],
  },
  rack: {
    scene: 'netRack', from: 'path', at: [560, 654], face: 1, flags: { met: 1, told: 1, kind: 1, gotSprat: 1 }, inv: ['pole', 'sprat'], held: 'sprat',
    mouse: [728, 452], line: ['pim', 'Mortimer sits on something shiny. A stick would not be polite. Something tasty might be.'],
  },
  shed: {
    scene: 'boatShed', from: 'door', at: [960, 656], face: 1, flags: { ...MEMORY, scarfGot: 1, scarfFree: 1 }, inv: ['pole', 'key', 'scarf'], held: 'pole',
    mouse: [1096, 466], line: ['pim', 'A pole is only a lever with ambitions. Easy now, rusty latch.'],
  },
  lamp: {
    scene: 'lampRoom', from: 'hatch', at: [820, 656], face: 1, flags: { ...MEMORY, scarfGot: 1, oilFilled: 1, lensClean: 1, lit: 1, ended: 1, hasOil: 1, latchOpen: 1 }, inv: ['pole', 'key'], held: null,
    mouse: [700, 300], line: ['odile', 'You poked my gull with a stick, and still lit my lamp. Mortimer has not forgiven you. I have.'], odile: true,
  },
};

/** Applies a staged state; returns the clock time to freeze at, or null when the name is unknown. */
export function applyShot(name) {
  const s = SHOTS[name];
  if (!s) return null;
  state.flags = { ...s.flags }; state.inv = [...s.inv]; state.held = s.held;
  fx.odileUp = !!s.odile;
  enterScene(s.scene, s.from);
  snapTo(pim, s.at[0], s.at[1]); pim.face = s.face;
  mouse.x = s.mouse[0]; mouse.y = s.mouse[1]; mouse.seen = true;
  say(s.line[0], s.line[1]); skipTypewriter();
  return 3.4;
}

export const SHOT_NAMES = Object.keys(SHOTS);
