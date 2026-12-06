// Clicks and keys become actions: walk, then look/use/talk/go on a hotspot, with or without a held item. Answers at once.
import { state } from '../story/flags.js';
import { ITEMS, refusal } from '../story/script.js';
import { COMBOS } from '../story/puzzles.js';
import { say, dialogueActive, choosing, advance, choose, choiceAt, BOX } from '../ui/dialogue.js';
import { slotAt, STRIP_Y } from '../ui/inventory.js';
import { walkTo, faceToward, clampTo } from './walker.js';
import { edda, scene } from './stage.js';
import * as sfx from '../audio/sfx.js';

let pending = null;
let busy = false;
export const isBusy = () => busy;

const text = (v) => (typeof v === 'function' ? v() : v);
export const visibleHotspots = () => scene().hotspots().filter((h) => h.visible !== false);
const inside = (h, x, y) => x >= h.rect[0] && x <= h.rect[0] + h.rect[2] && y >= h.rect[1] && y <= h.rect[1] + h.rect[3];
export const hotspotAt = (x, y) => (y < STRIP_Y ? visibleHotspots().find((h) => inside(h, x, y)) : undefined);

const VERBS = { look: 'Look at', use: 'Use', talk: 'Talk to', go: 'Go to' };

/** What the cursor should show and say at (x, y). */
export function hoverInfo(x, y) {
  const si = slotAt(x, y);
  if (si >= 0) return { mode: 'walk', label: `${state.held === state.inv[si] ? 'Holding' : 'Pick up'} ${ITEMS[state.inv[si]].name}` };
  const h = hotspotAt(x, y);
  if (!h) return { mode: 'walk', label: '' };
  if (state.held) return { mode: 'use', label: `Use ${ITEMS[state.held].name} on ${noun(h)}`, h };
  return { mode: h.verb, label: `${VERBS[h.verb]} ${h.name}`, h };
}
const noun = (h) => (h.id === 'hester' ? h.name : h.name.toLowerCase());

async function run(fn) {
  busy = true;
  try { await fn(); } catch (e) { console.error(e); }
  busy = false;
}

async function actOn(h) {
  if (h.act) await h.act();
  else await say('edda', text(h.look));
}

async function useOn(h, item) {
  const fn = h.use && h.use[item];
  state.held = null;
  const result = fn ? await fn() : false;
  if (result === false) { sfx.nope(); await say('edda', refusal(ITEMS[item].name, noun(h))); }
}

function arrive() {
  if (!pending) return;
  const job = pending; pending = null;
  faceToward(edda, job.h.rect[0] + job.h.rect[2] / 2);
  run(job.fn);
}

/** Called each frame with true on the frame Edda stops walking. */
export function onArrive() { arrive(); }

export function startWalk(x, y, run2) {
  walkTo(edda, scene().bounds, x, y, run2);
  sfx.click();
}

export function onClick(x, y, button, dbl) {
  if (dialogueActive()) {
    if (choosing()) { if (y >= BOX.y && y <= BOX.y + BOX.h) choose(choiceAt(y)); } else advance();
    return;
  }
  if (busy) return;
  const si = slotAt(x, y);
  if (si >= 0) {
    const id = state.inv[si];
    if (button === 2) run(() => say('edda', ITEMS[id].look));
    else if (state.held && state.held !== id && COMBOS[`${state.held}+${id}`]) { const f = COMBOS[`${state.held}+${id}`]; run(f); }
    else { state.held = state.held === id ? null : id; sfx.click(); }
    return;
  }
  if (y >= STRIP_Y) return;
  const h = hotspotAt(x, y);
  if (button === 2) { if (h) run(() => say('edda', text(h.look))); else state.held = null; return; }
  if (!h) { pending = null; startWalk(x, y, dbl); return; }
  const item = state.held;
  pending = { h, fn: () => (item ? useOn(h, item) : actOn(h)) };
  const [sx, sy] = h.stand || [edda.x, edda.y];
  startWalk(sx, sy, dbl);
  if (!edda.walking) arrive();
}

export function onKey(key) {
  const k = key.toLowerCase();
  if (dialogueActive()) {
    if (choosing() && '123'.includes(k) && k) choose(Number(k) - 1);
    else if (!choosing() && (k === ' ' || k === 'enter')) advance();
    return;
  }
  if (k === 'escape') { state.held = null; if (edda.walking) { edda.x = edda.tx; edda.y = edda.ty; edda.walking = false; arrive(); } return; }
  const dir = { arrowleft: [-170, 0], a: [-170, 0], arrowright: [170, 0], d: [170, 0], arrowup: [0, -50], w: [0, -50], arrowdown: [0, 50], s: [0, 50] }[k];
  if (dir && !busy) { pending = null; const [tx, ty] = clampTo(scene().bounds, edda.x + dir[0], edda.y + dir[1]); startWalk(tx, ty, false); }
}
