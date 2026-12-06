// The puzzle chain, one function per step: gull and spectacles, the stuck latch, the lamp room, and the ending.
import { flag, setFlag, fx } from './flags.js';
import { say } from '../ui/dialogue.js';
import { addItem, removeItem, hasItem } from '../ui/inventory.js';
import { goTo } from '../engine/nav.js';
import { endingLines } from './script.js';
import * as sfx from '../audio/sfx.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const pim = (text) => say('pim', text);

export async function takeSprat() {
  if (hasItem('sprat')) return pim('One sprat is plenty. The rest can keep dreaming of the sea.');
  addItem('sprat'); sfx.pickup(); setFlag('gotSprat');
  return pim('A sprat. Silver, smelly, and exactly what a gull respects.');
}

export async function pokeGull() {
  if (flag('gullGone')) return pim('Mortimer is busy with his sprat. I will let him be.');
  setFlag('poked'); fx.gullFlap = 1; sfx.gull();
  await pim('Shoo! You are sitting on something shiny, you feathered lump.');
  await pim('He ruffles up and sits down harder. Rude. And somebody will have noticed that.');
}

export async function feedGull() {
  removeItem('sprat'); setFlag('gullGone'); fx.gullFlap = 1; sfx.gull();
  await pim('A sprat for a seat. Fair trade, friend.');
  await wait(250);
  await pim('He is off to eat it. And there, under him, spectacles.');
}

export async function takeSpecs() {
  addItem('spectacles'); setFlag('hasSpecs'); sfx.pickup();
  await pim('Odile\'s spectacles. One lens smells strongly of fish.');
}

export async function openLatch() {
  sfx.clunk(); setFlag('latchOpen');
  await pim('A pole is only a lever with ambitions. There, the latch is gone and the cupboard swings open.');
}

export async function takeOil() {
  addItem('oilcan'); setFlag('hasOil'); sfx.pickup();
  await pim('A full can of lamp oil. The lighthouse is going to be very pleased.');
}

export async function enterLighthouse() {
  sfx.creak();
  await pim('The key turns like it was waiting. Up the stair, a hundred and nine steps, I counted twice.');
  goTo('lampRoom', 'hatch');
}

export async function fillLamp() {
  removeItem('oilcan'); setFlag('oilFilled'); sfx.pour();
  await pim('Glug, glug. The reservoir drinks it down and the wick goes dark and glossy.');
}

export async function wipeLens() {
  removeItem('scarf'); setFlag('lensClean'); sfx.wipe();
  await pim('Round and round. The fog comes off in grey ribbons, and the old glass glints.');
}

export async function lightLamp() {
  if (!flag('oilFilled')) return pim('Dry as a biscuit. The lamp needs oil before it needs fire.');
  if (!flag('lensClean')) return pim('The glass is thick with fog. The beam would just smear. Wipe the lens first.');
  await pim('Pilot flame to the wick. Hold steady, Pim.');
  sfx.flame(); setFlag('lit'); fx.beam = 0;
  await wait(1100);
  sfx.horn();
  await pim('Light! The beam is sweeping the bay, and out there a ferry horn answers!');
  fx.odileUp = true; sfx.creak();
  await pim('Boots on the stair. That will be Odile, out of breath.');
  for (const [who, text] of endingLines()) await say(who, text);
  setFlag('ended'); fx.card = true; sfx.chime();
}

export const lampHint = () => (!flag('oilFilled') ? 'The lamp. Brass reservoir, bone-dry wick. It wants oil, then fire.' : !flag('lensClean') ? 'Oil in, wick ready. But that fogged lens needs wiping before anything is lit.' : 'Oil in, glass clear. Only the pilot flame left.');
