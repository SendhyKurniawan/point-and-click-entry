// Odile's conversation: she remembers manners, pokes and trades, and her greeting and choices change with them.
import { flag, setFlag } from './flags.js';
import { say, ask } from '../ui/dialogue.js';
import { addItem, removeItem, hasItem } from '../ui/inventory.js';
import * as sfx from '../audio/sfx.js';

export function greeting() {
  if (flag('ended')) return 'The Wren is in port and the lamp is lit. Go on, enjoy the fog while it is friendly.';
  if (flag('hasKey')) return flag('poked') ? 'You again. The one who pokes gulls and returns spectacles. I am still deciding which.' : 'You again. The one with good manners. Go on, light my lighthouse.';
  if (flag('poked')) return 'I heard Mortimer complaining from here. Was that your pole? Fetch my spectacles, shadow.';
  if (flag('met')) return 'Back again, and still no spectacles? Where the nets dry, lamplighter.';
  return 'A shadow in the fog! Name and business, lamplighter.';
}

const line = (text) => say('odile', text);

function menu() {
  const m = [];
  if (!flag('hasKey')) m.push({ text: 'Could I borrow the lighthouse key?', run: askKey });
  else if (!flag('scarfGot')) m.push({ text: 'Any cloth to spare? The lens is fogged.', run: askScarf });
  if (!flag('kind')) m.push({ text: 'Lovely cap. And what a handsome gull.', run: praise });
  else if (!flag('cheeky')) m.push({ text: 'Does the gull bite?', run: cheek });
  if (m.length < 2) m.push({ text: 'What do the ferry flags say?', run: ferry });
  return [...m.slice(0, 2), { text: flag('met') ? 'See you, Harbourmistress.' : 'Never mind.' }];
}

export async function talkToOdile() {
  await line(greeting());
  setFlag('met');
  for (;;) {
    const opts = menu();
    const i = await ask('pim', opts.map((o) => o.text));
    if (!opts[i].run) return;
    await opts[i].run();
    if (flag('ended')) return;
  }
}

async function askKey() {
  if (!flag('told')) { await line('Not to a shadow in the fog, no. And I cannot read the ferry flags without my spectacles.'); await line('I left them where the nets dry. Gulls love shiny things, mind.'); setFlag('told'); }
  else await line('Spectacles first. Where the nets dry. A gull sits on everything shiny.');
}
async function praise() { await line('Hm. Manners. Rare as dry socks. His name is Mortimer, and he likes you better than he should.'); setFlag('kind'); }
async function cheek() { await line('Only people who ask. Mortimer? Bite him. ...He is asleep. Lucky you.'); setFlag('cheeky'); }
async function ferry() {
  if (flag('gaveSpecs')) await line('Nine bells and a blue pennant. The Wren is waiting for a light, and so am I.');
  else await line('A red blur and a blue blur. That is all you get without my spectacles.');
}
async function askScarf() {
  if (flag('kind')) { await line('Take my scarf. Soft as a gull belly. You were kind about the cap, so it is free.'); setFlag('scarfFree'); getScarf(); }
  else { await line('Cloth costs, shadow. Bring me a fresh sprat and the scarf is yours.'); setFlag('wantsSprat'); }
}
function getScarf() { addItem('scarf'); setFlag('scarfGot'); sfx.pickup(); }

/** Items used on Odile: spectacles open the key, a sprat buys the scarf. Returns false when she has no opinion. */
export async function useOnOdile(item) {
  if (item === 'spectacles') {
    removeItem('spectacles'); setFlag('gaveSpecs'); sfx.chime();
    await line('There! The world has edges again. Nine bells, blue pennant: the Wren waits on a light.');
    await line(flag('poked') ? 'Mortimer says you poked him with a stick. Gulls exaggerate. Mostly.' : 'And you fed the gull instead of fighting him. Good manners.');
    await line('Take the key. Keep soot off the stair-rail.');
    addItem('key'); setFlag('hasKey'); sfx.pickup();
    return true;
  }
  if (item === 'sprat' && flag('hasKey') && !flag('scarfGot')) {
    removeItem('sprat');
    await line(flag('wantsSprat') ? 'A sprat for a scarf. Fair trade.' : 'For me? How thoughtful. I will trade you my scarf for it.');
    getScarf();
    return true;
  }
  if (item === 'sprat' && !hasItem('spectacles')) { await line('Do not wave fish at me. Take it to the gull, not the harbourmistress.'); return true; }
  return false;
}
