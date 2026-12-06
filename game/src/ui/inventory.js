// The inventory strip along the bottom: chunky item slots, click to hold an item, right-click to look.
import { C } from '../art/palette.js';
import { vGrad } from '../art/paintKit.js';
import { drawItem } from '../art/itemIcons.js';
import { state, touch } from '../story/flags.js';
import { ITEMS } from '../story/script.js';

export const STRIP_Y = 698;
const SLOT = 88, GAP = 14, X0 = 176;

export const hasItem = (id) => state.inv.includes(id);
export function addItem(id) { if (!hasItem(id)) state.inv.push(id); touch(); }
export function removeItem(id) { state.inv = state.inv.filter((i) => i !== id); if (state.held === id) state.held = null; touch(); }

export const slotX = (i) => X0 + i * (SLOT + GAP);
export function slotAt(x, y) {
  if (y < STRIP_Y) return -1;
  const i = Math.floor((x - X0) / (SLOT + GAP));
  return i >= 0 && i < state.inv.length && x - slotX(i) <= SLOT ? i : -1;
}

export function drawInventory(ctx, t, mouse) {
  vGrad(ctx, STRIP_Y, 800 - STRIP_Y, [[0, '#1a2234'], [1, '#0a0e18']]);
  ctx.fillStyle = C.brass; ctx.fillRect(0, STRIP_Y - 3, 1280, 5);
  ctx.fillStyle = 'rgba(160,200,255,0.16)'; ctx.fillRect(0, STRIP_Y + 2, 1280, 2);
  ctx.font = 'bold 22px Georgia'; ctx.fillStyle = C.brass; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('POCKETS', 28, STRIP_Y + 36); ctx.font = '18px Georgia'; ctx.fillStyle = 'rgba(248,233,196,0.55)'; ctx.fillText(`${state.inv.length} of 8`, 28, STRIP_Y + 62);
  for (let i = 0; i < Math.min(8, state.inv.length + 2); i++) {
    const x = slotX(i), y = STRIP_Y + 6, id = state.inv[i];
    const held = id && state.held === id, hover = slotAt(mouse.x, mouse.y) === i;
    ctx.beginPath(); ctx.roundRect(x, y, SLOT, SLOT, 14);
    ctx.fillStyle = held ? 'rgba(255,179,71,0.35)' : 'rgba(6,10,20,0.75)'; ctx.fill();
    ctx.lineWidth = held || hover ? 4 : 2.5; ctx.strokeStyle = held ? C.lamp : hover ? C.cream : 'rgba(224,168,62,0.55)'; ctx.stroke();
    if (id) drawItem(ctx, id, x + SLOT / 2, y + SLOT / 2 + (hover ? -2 : 0), 80);
  }
  ctx.font = '18px Georgia'; ctx.fillStyle = 'rgba(248,233,196,0.5)'; ctx.textAlign = 'right';
  ctx.fillText('Tab: hints   M: sound   Esc: skip', 1256, STRIP_Y + 50);
}
