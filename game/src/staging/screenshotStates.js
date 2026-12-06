// Staged, deterministic game states for ?shot=<name>: the same code that plays the game, put in a moment worth photographing.
import { state, fx } from '../story/flags.js';
import { say, skipTypewriter } from '../ui/dialogue.js';
import { enterScene, edda } from '../engine/stage.js';
import { snapTo } from '../engine/walker.js';
import { mouse } from '../engine/input.js';

const BASE = { met: 1, doorShut: 1, kind: 1, clockSeen: 1, clockOpen: 1 };

const SHOTS = {
  cover: {
    scene: 'foyer', from: 'start', at: [640, 662], face: -1, flags: { ...BASE, cupSeen: 1, cardSeen: 1 }, inv: ['lantern', 'winkey', 'placecard', 'teacup'], held: null,
    mouse: [900, 440], line: ['hester', 'You have been in the dining room. Mind what you lift in there, Inspector. The house was laid for three.'],
  },
  dining: {
    scene: 'diningRoom', from: 'foyer', at: [980, 668], face: 1, flags: { ...BASE, cupSeen: 1 }, inv: ['lantern', 'winkey', 'teacup'], held: 'winkey',
    mouse: [1150, 400], line: ['edda', 'The key would fit, but a music box wants carrying to someone who might know its tune.'],
  },
  remembers: {
    scene: 'library', from: 'foyer', at: [470, 664], face: 1, flags: { ...BASE, cupSeen: 1, cardSeen: 1, boxTaken: 1, boxWound: 1, hummed: 1, shelfFound: 1 }, inv: ['lantern', 'placecard', 'teacup', 'musicbox'], held: null,
    mouse: [296, 462], line: ['hester', 'I have kept something from you, Inspector, because nobody ever asked. There is one book he never let me dust: the Tide Tables, low on the left-hand shelf.'],
  },
  reveal: {
    scene: 'study', from: 'door', at: [700, 668], face: -1, flags: { ...BASE, cupSeen: 1, cardSeen: 1, boxTaken: 1, boxWound: 1, hummed: 1, shelfFound: 1, bookPulled: 1, drawerEmptied: 1, studyOpen: 1, letterSeen: 1, ledgerSeen: 1, solved: 1 }, inv: ['lantern', 'placecard', 'teacup', 'letter', 'ledger'], held: null,
    mouse: [1020, 340], line: ['hester', 'You shut the door against the wind when nobody else would. I knew then you would look properly, Inspector.'], reveal: 1,
  },
};

/** Applies a staged state; returns the clock time to freeze at, or null when the name is unknown. */
export function applyShot(name) {
  const s = SHOTS[name];
  if (!s) return null;
  state.flags = { ...s.flags }; state.inv = [...s.inv]; state.held = s.held;
  fx.reveal = s.reveal || 0;
  enterScene(s.scene, s.from);
  snapTo(edda, s.at[0], s.at[1]); edda.face = s.face;
  mouse.x = s.mouse[0]; mouse.y = s.mouse[1]; mouse.seen = true;
  say(s.line[0], s.line[1]); skipTypewriter();
  return 3.4;
}

export const SHOT_NAMES = Object.keys(SHOTS);
