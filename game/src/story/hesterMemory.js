// Mrs Hester Vane's conversation: she remembers the door, the lantern, the music box and what Edda found, and her words change.
import { flag, setFlag, state, trusted, fx } from './flags.js';
import { say, ask } from '../ui/dialogue.js';
import { hasItem } from '../ui/inventory.js';
import * as sfx from '../audio/sfx.js';

const H = (text) => say('hester', text);
const E = (text) => say('edda', text);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const found = () => ['placecard', 'teacup', 'letter', 'ledger'].filter((i) => hasItem(i) || flag(`gave_${i}`)).length;

export function greeting() {
  if (flag('solved')) return 'It is quiet now. I did not know a house could be quiet.';
  if (trusted()) {
    if (flag('drawerEmptied')) return 'You found the study key. All these years I wondered where he hid it, and it was the one place I was forbidden to dust.';
    if (found() >= 2) return 'You have been in the dining room. Mind what you lift in there, Inspector. The house was laid for three.';
    return 'Thirty years that door has banged, and you are the first to shut it, Inspector. Thank you.';
  }
  if (flag('rude')) return found() >= 2 ? 'Two rooms in, and you still carry that lamp like an accusation, Inspector.' : 'You and your lamp, Inspector. Go on. Point it at something that can answer back.';
  return '';
}

function menu() {
  const m = [];
  if (trusted()) {
    m.push({ text: 'Tell me about the night Silas vanished.', run: night });
    m.push({ text: 'What stopped the clock?', run: clockKind });
  } else {
    m.push({ text: 'What stopped the clock?', run: clockRude });
    m.push({ text: flag('apologised') ? 'I meant what I said about the lamp.' : 'I owe you an apology for the lamp.', run: apologise });
  }
  return [...m, { text: 'I will keep looking.' }];
}

export async function talkToHester() {
  if (state.scene === 'library') return libraryTalk();
  if (state.scene === 'study') return H(greeting() || 'Go on, Inspector.');
  if (!trusted() && !flag('rude')) {
    setFlag('met');
    await E('Mrs Vane? ... Her mouth moves, but each bang of the front door rattles the words out of her. I will have to deal with that door first.');
    return;
  }
  await H(greeting());
  setFlag('met');
  for (;;) {
    const opts = menu();
    const i = await ask('edda', opts.map((o) => o.text));
    if (!opts[i].run) return;
    await opts[i].run();
  }
}

async function night() {
  await H('Dinner was laid for three: Master Silas, Mr Ambrose, and a guest who never came. I carried the tray up and set the cups. I did not pour them.');
  await H('By the time I came back, the clock had stopped, the house was silent, and I was the one they blamed. Look for who sat where, Inspector.');
  setFlag('nightTold');
}
async function clockKind() {
  await H('Seventeen minutes past three, in the morning. Someone stopped it, and it was not I. The case latch sticks, and the key lives inside, where I could not reach it.');
  if (!flag('clockSeen')) await E('A latch that sticks in dust. I should look closer, with the lantern held right up to it.');
}
async function clockRude() {
  await H('Stopped at a quarter past three. Ask your lamp: it is so keen to see things.');
  if (!flag('clockSeen')) await E('Fair enough. The lantern, held close to the clock case, then.');
}
async function apologise() {
  if (flag('apologised')) { await H('Once is enough. Say it twice and it starts to sound practised.'); return; }
  setFlag('apologised');
  await H('Words. Thirty years of words. But you said it to my face and not to the wall. That is something.');
}

/** Items shown to Hester: she reacts to each piece of evidence, differently if she trusts Edda. Returns false for items she has no view on. */
export async function useOnHester(item) {
  if (item === 'lantern') return lanternInFace();
  const good = trusted();
  const R = {
    teacup: [good ? 'That cup. I carried it, I did not pour it. The tray was still warm, and a gentleman had been into the kitchen before me.' : 'My own tray. If you think I stirred it, Inspector, say so plainly.', 'a cup'],
    placecard: [good ? '"Ambrose". Face down. Master Silas laid that card himself, I watched him. He said: let us see if my brother will sit.' : 'A card. A name. I laid no cards that night, so do not look at me.'],
    letter: [good ? 'He wrote to him? Then he meant to speak and could not. That is a thing a person can be blamed for and still be pitied.' : 'Letters are for gentlemen. I was only the housekeeper.'],
    ledger: [good ? 'Debts. Master Silas never said. A house this size eats gold quietly, Inspector.' : 'Sums, columns, men. None of it mine. Are you going to point your lamp at it too?'],
    musicbox: [good ? 'His music box! It needs the little winding key, the one that lives with the clock. Wind it, and I will hear the rest of the tune.' : 'He had one like that. It does not speak without its key. Neither shall I.'],
  }[item];
  if (!R) return false;
  await H(R[0]);
  return true;
}

async function lanternInFace() {
  if (flag('rude')) { await H('Again? You made the point the first time, Inspector.'); return true; }
  setFlag('rude'); setFlag('kind', false);
  await E('I lift the lantern straight into her face. The candle in her hand gutters; the housekeeper thins like breath on a window.');
  fx.flicker = 1; sfx.nope(); await wait(900);
  await H('You and your lamp, Inspector.');
  await E('She does not look angry. She looks like someone who has been looked at, a great many times, and not seen.');
  return true;
}

// ---- the library, after the music box is wound ----
async function libraryTalk() {
  if (!flag('hummed')) {
    setFlag('hummed'); sfx.hum();
    if (trusted()) {
      await H('Hm-hm, hm-hm, hm... how does it go after the bridge? ... Oh. It is Master Silas\'s tune. He hummed it every night over the tea tray.');
      await H('I have kept something from you, Inspector, because nobody ever asked. There is one book he never let me dust: the Tide Tables, low on the left-hand shelf.');
      setFlag('shelfFound');
      await E('The one book never dusted. Then it is the one book always handled.');
    } else {
      await H('Hm-hm... no. That tune was for people who shut doors. Do not stand there with your lamp; use it on the shelves, it is good at finding things.');
      await E('Shelves, then. If a book is handled, the dust will say so.');
    }
    return;
  }
  await H(trusted() ? (flag('bookPulled') ? 'The drawer! He kept his keys where I was forbidden to dust. Clever, and cruel, and typical.' : 'The Tide Tables, low on the left. Pull it, Inspector. It was never meant to stay put.') : (flag('shelfFound') ? 'You found it yourself, then. Good. I did not help, and I will not pretend I did.' : 'You are still here. The shelves, Inspector. Your lamp, their dust.'));
}
