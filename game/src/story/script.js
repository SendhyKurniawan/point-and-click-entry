// Words of the game that are not tied to one hotspot: item descriptions, opening, ending, and refusals.
import { flag, trusted } from './flags.js';

export const ITEMS = {
  lantern: { name: 'lantern', look: 'My storm lantern. Brass, a cracked pane, and a flame that has never once lied to me.' },
  winkey: { name: 'winding key', look: 'A small brass key with a square socket. Clock-winder, music-box-winder: same family of key, same family of secrets.' },
  studykey: { name: 'study key', look: 'A long iron key, cold as a doorknob in January. Silas Marrow kept it where nobody dusted.' },
  musicbox: { name: 'music box', look: 'A walnut music box with a brass comb. It has no winding key, so it has no voice.' },
  placecard: { name: 'place card', look: 'A place card in a looping hand: "Ambrose". It was laid face down. Nobody lays a card face down by accident.' },
  teacup: { name: 'cold teacup', look: 'A cold teacup. A bitter dark film in the bottom, and a smell I know from the apothecary: laudanum.' },
  letter: { name: 'unsent letter', look: 'Ambrose to Silas, never posted: "I cannot pay what I owe, and you will not forgive it. Tonight, then."' },
  ledger: { name: 'ledger of debts', look: 'Silas Marrow\'s ledger. One column of names, one of sums. Ambrose\'s column runs off the page.' },
};

export const OPENING = [
  ['edda', 'Marrowgate Hall. Thirty years shut, and the parish says dinner is still laid for three.'],
  ['edda', 'Click the floor to walk, click glowing things to look, use and talk. Hold Tab to see them all.'],
];

export function refusal(item, name) {
  const lines = [`Holding my ${item} up to the ${name} tells me nothing new.`, `The ${name} has no use for my ${item}.`, `I cannot see how my ${item} and the ${name} belong together.`];
  return lines[(item.length + name.length) % 3];
}

/** Hester's closing words depend on how Edda treated her and what Edda found: the heart of "she remembers". */
export function endingLines() {
  const out = [];
  out.push(['hester', trusted()
    ? 'You shut the door against the wind when nobody else would. I knew then you would look properly, Inspector.'
    : flag('apologised') ? 'You swung your lamp at me, then said you were sorry. I have not decided about the sorry. I am glad of the lamp, though.'
      : 'You pointed your lamp in my face before you ever pointed it at the truth, Inspector. But you did point it at the truth.']);
  out.push(['hester', flag('boxWound') ? 'And you wound his little tune. Master Silas hummed it over the tea tray, and I have hummed it alone for thirty years.' : 'I carried the tea cups that night and never poured them. Now someone else knows it too.']);
  out.push(['hester', flag('clockOpen') ? 'Wind the clock if you like. It can run on to a quarter past three tomorrow, and the day after, and not stop for anyone.' : 'The clock can keep its quarter past three. It has earned the rest.']);
  return out;
}

export function memoryList() {
  const out = [];
  out.push(trusted() ? 'You shut the door against the wind.' : 'You put your lantern in her face.');
  if (flag('apologised')) out.push('You said you were sorry, afterwards.');
  if (flag('boxWound')) out.push('You wound the music box, and she hummed.');
  out.push(flag('cardSeen') && flag('cupSeen') ? 'You found the place card and the cold cup.' : 'You found what the house let you find.');
  out.push(flag('shelfFound') && trusted() ? 'She told you which book Master Silas never let her dust.' : 'You found the book by its clean spine, the long way.');
  return out;
}
