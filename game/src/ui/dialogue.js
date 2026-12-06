// Dialogue box with portrait, speaker name, big text and numbered choices. say() and ask() return promises.
import { C } from '../art/palette.js';
import { wrapText } from '../art/paintKit.js';
import { eddaPortrait } from '../art/edda.js';
import { hesterPortrait } from '../art/hester.js';

const WHO = { edda: { name: 'Inspector Edda Crane', col: '#ffc680', portrait: eddaPortrait }, hester: { name: 'Mrs Hester Vane', col: '#9ff0e0', portrait: hesterPortrait } };
let cur = null;
let clock = 0;

export const dialogueActive = () => !!cur;
export const speaker = () => (cur && !cur.options ? cur.who : null);
export const choosing = () => !!(cur && cur.options);
export const optionCount = () => (cur && cur.options ? cur.options.length : 0);

export function say(who, text) {
  return new Promise((resolve) => { cur = { who, text, start: clock, resolve }; });
}

export function ask(who, options) {
  return new Promise((resolve) => { cur = { who, options, start: clock, resolve }; });
}

export function updateDialogue(dt) { clock += dt; }
export function skipTypewriter() { if (cur) cur.start = -999; }

const CHARS_PER_SEC = 90;
const shown = () => Math.floor((clock - cur.start) * CHARS_PER_SEC);

/** Click or Space: finish the line first, then close it. */
export function advance() {
  if (!cur || cur.options) return;
  if (shown() < cur.text.length) { cur.start = -999; return; }
  const done = cur; cur = null; done.resolve();
}

export function choose(i) {
  if (!cur || !cur.options || i < 0 || i >= cur.options.length) return false;
  const done = cur; cur = null; done.resolve(i);
  return true;
}

export const BOX = { x: 40, y: 14, w: 1200, h: 196 };
export function choiceAt(y) {
  if (!cur || !cur.options) return -1;
  const i = Math.floor((y - 78) / 40);
  return i >= 0 && i < cur.options.length ? i : -1;
}

export function drawDialogue(ctx, t, mouse) {
  if (!cur) return;
  const who = WHO[cur.who], { x, y, w, h } = BOX;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 22);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; ctx.fillStyle = 'rgba(6,10,24,0.95)'; ctx.fill(); ctx.shadowBlur = 0;
  ctx.lineWidth = 4; ctx.strokeStyle = C.brass; ctx.stroke();
  ctx.beginPath(); ctx.roundRect(x + 8, y + 8, w - 16, h - 16, 16); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(224,168,62,0.4)'; ctx.stroke();
  const talking = !cur.options && shown() < cur.text.length ? (Math.sin(t * 22) > 0 ? 1 : 0.2) : 0;
  who.portrait(ctx, x + 22, y + 24, 148, t, talking);
  ctx.lineWidth = 3.5; ctx.strokeStyle = C.brass; ctx.beginPath(); ctx.roundRect(x + 22, y + 24, 148, 148, 14); ctx.stroke();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 27px Georgia, serif'; ctx.fillStyle = who.col;
  ctx.fillText(who.name, x + 196, y + 48);
  ctx.font = '31px Georgia, serif';
  if (cur.options) {
    cur.options.forEach((o, i) => {
      const hot = mouse.y > y && choiceAt(mouse.y) === i && mouse.x > x + 190;
      ctx.fillStyle = hot ? C.lamp : C.cream;
      ctx.fillText(`${i + 1}.  ${o}`, x + 196, y + 92 + i * 40);
    });
  } else {
    ctx.fillStyle = C.cream;
    wrapText(ctx, cur.text, w - 240).forEach((ln, i, all) => {
      const before = all.slice(0, i).join(' ').length + (i ? 1 : 0);
      ctx.fillText(ln.slice(0, Math.max(0, shown() - before)), x + 196, y + 92 + i * 38);
    });
    if (shown() >= cur.text.length) { ctx.fillStyle = C.lamp; ctx.font = '24px Georgia'; ctx.textAlign = 'right'; ctx.fillText(Math.sin(t * 5) > 0 ? '▼' : '▽', x + w - 28, y + h - 24); }
  }
  ctx.restore();
}
