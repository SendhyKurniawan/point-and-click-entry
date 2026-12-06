// The puzzle chain, one function per step: door, clock, music box, library, study key, and the deduction that ends it.
import { flag, setFlag, state, fx, trusted } from './flags.js';
import { say } from '../ui/dialogue.js';
import { addItem, removeItem, hasItem } from '../ui/inventory.js';
import { goTo } from '../engine/nav.js';
import { endingLines } from './script.js';
import { runBoard, haveEvidence } from './deduction.js';
import * as sfx from '../audio/sfx.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const edda = (text) => say('edda', text);
const take = (item) => { addItem(item); sfx.pickup(); };

// ---- foyer ----
export async function shutDoor() {
  if (flag('doorShut')) return edda('Shut. The wind is outside where it belongs.');
  sfx.clunk(); setFlag('doorShut');
  if (!flag('rude')) setFlag('kind');
  await edda('I put my shoulder to the front door and drop the bar. The banging stops. The whole hall seems to let out a breath.');
  if (trusted()) await say('hester', 'Thirty years it has banged, Inspector, and you are the first to shut it. Thank you.');
  else await say('hester', 'Too late for kindness, Inspector. But the door was a fair thing to do.');
}

export async function lanternOnClock() {
  if (flag('clockSeen')) return edda('The same scratches, in the same hurry. Someone worked this latch from the outside, in the dark.');
  setFlag('clockSeen');
  await edda('Lantern close to the case. Scratches around the latch, fresh as thirty-year-old scratches can be: somebody forced it, then closed it again.');
  await edda('The hands say seventeen minutes past three. That is not a time, it is a signature.');
}

export async function openClock() {
  if (flag('clockOpen')) return edda('An empty clock case and a smell of old brass.');
  if (!flag('clockSeen')) return edda('The glass is grey with dust and the latch is a smudge. I need the lantern held right up against it.');
  sfx.clunk(); setFlag('clockOpen'); take('winkey');
  await edda('The latch gives with a sigh. Behind the pendulum, hung on a nail: a small brass winding key.');
}

export async function lanternOnPortrait() {
  setFlag('portraitSeen');
  await edda('The lamp finds a name plate with every letter but the first scratched out: "S." Someone did not want a stranger to read this face.');
  await edda('Silas Marrow, then. The eyes have been painted to follow you around the room. I would prefer it if they would stop.');
}

// ---- dining room ----
export async function turnCard() {
  if (flag('cardSeen')) return edda('I have the card already: "Ambrose".');
  setFlag('cardSeen'); take('placecard');
  await edda('A place card, laid face down. I turn it over: "Ambrose". His brother. Silas laid a place for the man he suspected of something.');
}

export async function takeCup() {
  if (flag('cupSeen')) return edda('One cup is plenty of evidence.');
  setFlag('cupSeen'); take('teacup');
  await edda('A cup of cold tea with a bitter dark film in the bottom. Laudanum, if my nose is honest, and it generally is.');
}

export async function takeBox() {
  if (flag('boxTaken')) return edda('The sideboard has only dust where the music box stood.');
  setFlag('boxTaken'); take('musicbox');
  await edda('A walnut music box. The comb is intact but the winding socket is empty. It wants a key.');
}

// ---- winding the box: an item-on-item step only the story asks for ----
export const COMBOS = { 'winkey+musicbox': windBox, 'musicbox+winkey': windBox };

async function windBox() {
  removeItem('winkey'); setFlag('boxWound'); sfx.musicBox();
  await edda('The key turns, and the comb begins a slow tune: eight notes, a pause, eight notes more.');
  if (state.scene === 'library') await say('hester', 'Oh.');
  else await edda('Somewhere in the house, a long way off, a woman starts to hum the second half. It came from the library.');
  state.held = null;
}

// ---- library ----
export async function lanternOnShelves() {
  if (flag('shelfFound')) return edda('One spine on the left shelf, handled so often it has no dust at all.');
  setFlag('shelfFound');
  await edda('Thirty years of dust on every spine, except one. The "Tide Tables of the Marrow Coast", low on the left: its spine is clean and a little bent.');
}

export async function pullBook() {
  if (flag('bookPulled')) return edda('The book hangs half out of the shelf, and behind it the drawer I opened.');
  setFlag('bookPulled'); sfx.clunk();
  await edda('The book tilts and something clicks inside the wall. A thin drawer slides out beneath the shelf.');
}

export async function takeStudyKey() {
  if (flag('drawerEmptied')) return edda('An empty drawer. Whoever hid it here knew his own house.');
  setFlag('drawerEmptied'); take('studykey');
  await edda('Inside the drawer, on a bed of dust: a long iron key. The study door, then.');
}

export async function openStudy() {
  if (flag('studyOpen')) { goTo('study', 'door'); return; }
  removeItem('studykey'); setFlag('studyOpen'); sfx.creak();
  await edda('The key turns like it has been waiting. The study door opens onto a smell of ink, dust and an afternoon that never ended.');
  goTo('study', 'door');
}

// ---- study ----
export async function takeLetter() {
  if (flag('letterSeen')) return edda('I have Ambrose\'s unsent letter. Unsent, and unburnt: what a strange man.');
  setFlag('letterSeen'); take('letter');
  await edda('An unsent letter under the blotter: "I cannot pay what I owe. You will not forgive it. Tonight, then." Ambrose. He never posted it, or never needed to.');
}

export async function takeLedger() {
  if (flag('ledgerSeen')) return edda('The ledger of debts. I have it.');
  setFlag('ledgerSeen'); take('ledger');
  await edda('Silas kept a ledger of debts. Page after page of his brother\'s name and every sum beside it, and a red line under the last: "paid or called in, by Easter".');
}

export async function lookPanel() {
  if (flag('solved')) return edda('The panel stands open on a small sealed room. I will not go in. Some rooms are for the quiet to keep.');
  await edda('The panelling has a seam too straight to be an accident. I cannot just break a wall in someone\'s house on a hunch. I need the board.');
}

export async function useBoard() {
  if (flag('solved')) return edda('The board has said all it will say.');
  if (!haveEvidence()) return edda('Pins, string, and a name or two. Not enough yet. I need the place card, the teacup, the letter and the ledger in my pockets before I can pin anything.');
  await runBoard();
  await edda('Ambrose Marrow, laudanum in the cold tea, and a ledger of debts. Silas never left the house. Let me open that panel.');
  sfx.clunk(); setFlag('solved');
  for (let i = 0; i < 24; i++) { fx.reveal = (i + 1) / 24; await wait(60); }
  sfx.creak();
  await edda('Behind the panel: a small sealed room. A chair, a shuttered lamp, a portrait turned to face the wall. Thirty years of undisturbed dust, and a house that was never haunted, only waiting.');
  await edda('Silas was never taken from the house. He was kept in it, by the man who inherited the rest. I will not go further. The quiet has been kept long enough.');
  for (const [who, text] of endingLines()) await say(who, text);
  await edda('Mrs Vane, you are cleared. The parish will say so from every pulpit in the county if I have to write it on their ceilings.');
  setFlag('ended'); fx.card = true; sfx.chime();
}
