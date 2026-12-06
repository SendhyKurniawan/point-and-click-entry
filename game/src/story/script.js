// Words of the game that are not tied to one hotspot: item descriptions, opening, ending, and refusals.
import { flag } from './flags.js';

export const ITEMS = {
  pole: { name: 'lighting pole', look: 'My lighting pole. Long, brass, a little bent. Good for lamps, levers and rude gulls.' },
  sprat: { name: 'sprat', look: 'A very silver, very smelly sprat. Gulls write poems about these.' },
  spectacles: { name: 'spectacles', look: "Odile's spectacles. Round, brass and thick as bottle ends." },
  key: { name: 'lighthouse key', look: "A heavy brass key, still warm from Odile's pocket." },
  oilcan: { name: 'oil can', look: 'A full can of lamp oil. It smells of whales, or possibly fish.' },
  scarf: { name: 'scarf', look: 'A striped wool scarf. Soft enough to wipe a lens.' },
};

export const OPENING = [
  ['pim', 'The lighthouse has gone dark, and the last ferry is due. Odile keeps the key.'],
  ['pim', 'Click the floor to walk. Click glowing things to look, use and talk. Hold Tab to see them all.'],
];

export function refusal(item, name) {
  const lines = [`The ${name} won't care about my ${item}.`, `I can't think why I'd use that on the ${name}.`, `The ${name} just stares back. Nothing happens.`];
  return lines[(item.length + name.length) % 3];
}

/** Odile's closing words depend on how Pim behaved: the heart of "she remembers". */
export function endingLines() {
  const lines = [['odile', 'Well. The beam has found the bay, and the Wren is answering with her horn.']];
  if (flag('poked')) lines.push(['odile', 'You poked my gull with a stick, and still lit my lamp. Mortimer has not forgiven you. I have.']);
  else if (flag('kind')) lines.push(['odile', 'Good manners all the way up the stair. Mortimer wants to adopt you.']);
  else lines.push(['odile', 'No manners to speak of, but a steady pole. That will do for a lamplighter.']);
  lines.push(['odile', flag('scarfFree') ? 'And you kept my scarf out of the soot. Keep it, it suits you.' : 'And a sprat for a scarf. A fair trade. Saltmere has a light again.']);
  return lines;
}

export function memoryList() {
  const out = [];
  out.push(flag('poked') ? 'You poked the gull with a pole.' : 'You fed the gull instead of fighting it.');
  if (flag('kind')) out.push('You complimented her hat.');
  if (flag('cheeky')) out.push('You asked if Mortimer bites.');
  out.push(flag('scarfFree') ? 'She gave you her scarf for free.' : 'You traded a sprat for her scarf.');
  return out;
}
