// The deduction board: Edda pins who, how and why, each with evidence items; wrong picks get a wry line and another try.
import { say, ask } from '../ui/dialogue.js';
import { hasItem } from '../ui/inventory.js';

const E = (t) => say('edda', t);

const STEPS = [
  { q: 'Who stopped the clock on Silas Marrow?', pin: 'I pin the place card and the letter under his name.', need: ['placecard', 'letter'], opts: [
    { t: 'Mrs Vane, the housekeeper who carried the tray', wry: 'She carried the tray, and was blamed for thirty years. That is gossip with a long memory, not evidence.' },
    { t: 'Ambrose Marrow, the brother (place card, letter)', ok: true },
    { t: 'Silas himself, run off from his debts', wry: 'A man who runs does not leave his dinner laid, his keys hidden and his portrait scratched. No.' }] },
  { q: 'How was it done?', pin: 'The cold teacup goes on the board, with its bitter stain.', need: ['teacup'], opts: [
    { t: 'A fall on the dark stair', wry: 'The stair dust is thick on every tread. Nobody has fallen on it in thirty years.' },
    { t: 'Laudanum in the tea (cold teacup)', ok: true },
    { t: 'The house simply took him', wry: 'Tempting, in this place. But houses do not buy laudanum from the apothecary.' }] },
  { q: 'And why?', pin: 'The ledger of debts, pinned, with the unsent letter beside it.', need: ['ledger'], opts: [
    { t: 'Jealousy over the housekeeper', wry: 'Romantic, and not in a single line of the letter. I will keep it for a novel.' },
    { t: 'A curse laid on the family', wry: 'The only thing cursed here is the accountancy. Try again.' },
    { t: 'Debts Silas would have called in (ledger)', ok: true }] },
];

export const haveEvidence = () => STEPS.every((s) => s.need.every((i) => hasItem(i)));

/** Runs the three picks. Returns true when all three are right. */
export async function runBoard() {
  await E('Pins, string and a bare board. Who, how, why. I will lay out what I have found.');
  for (const s of STEPS) {
    await E(s.q);
    for (;;) {
      const i = await ask('edda', s.opts.map((o) => o.t));
      if (s.opts[i].ok) { await E(s.pin); break; }
      await E(s.opts[i].wry);
    }
  }
  return true;
}
