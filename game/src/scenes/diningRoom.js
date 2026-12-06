// Scene 2, the dining room: a table still laid for three, a face-down place card, a cold teacup, a music box with no key.
import { C } from '../art/palette.js';
import { glow, poly, chunk, fogBand, light } from '../art/paintKit.js';
import { room, window_, moonSpill, chair, candlestick, doorway, cobweb } from '../art/props.js';
import { flag } from '../story/flags.js';
import { say } from '../ui/dialogue.js';
import { goTo } from '../engine/nav.js';
import { turnCard, takeCup, takeBox } from '../story/puzzles.js';

const SEATS = [380, 640, 900];

function plate(ctx, x, y) {
  ctx.beginPath(); ctx.ellipse(x, y, 56, 14, 0, 0, 7); chunk(ctx, '#e4e8f0', 3.5);
  ctx.beginPath(); ctx.ellipse(x, y, 34, 8, 0, 0, 7); ctx.strokeStyle = 'rgba(80,100,140,0.5)'; ctx.lineWidth = 2; ctx.stroke();
}

function paintStatic(ctx) {
  room(ctx, { seed: 5, top: '#2a1f48', bot: '#41335e', wain: '#43284a', wainLow: '#291a30', floorA: '#2b2234', floorB: '#3e3248', stripe: '#c8a8f0' });
  window_(ctx, 570, 120, 150, 260); moonSpill(ctx, 540, 200, 0.2);
  doorway(ctx, 60, 330, 130, 266, '#26365e');
  for (const x of SEATS) chair(ctx, x, 548, 1.12);
  // sideboard
  ctx.beginPath(); ctx.roundRect(1050, 446, 210, 150, 6); chunk(ctx, '#4a3024', 6);
  ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(1062, 458, 8, 130); for (const x of [1100, 1176]) { ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x, 470, 60, 100); }
  ctx.fillStyle = C.brass; ctx.fillRect(1030, 440, 250, 10);
  // the table, laid for three
  poly(ctx, [[250, 520], [1030, 520], [1104, 584], [176, 584]], '#a9b6d0', C.ink, 5);
  poly(ctx, [[176, 584], [1104, 584], [1116, 656], [164, 656]], '#7e8cae', C.ink, 5);
  ctx.strokeStyle = 'rgba(20,30,60,0.35)'; ctx.lineWidth = 4; for (let x = 230; x < 1100; x += 74) { ctx.beginPath(); ctx.moveTo(x, 588); ctx.lineTo(x - 6, 652); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(250, 524, 780, 5);
  for (const x of SEATS) plate(ctx, x, 552);
  candlestick(ctx, 510, 548); candlestick(ctx, 770, 548);
  cobweb(ctx, 0, 30, 1.6, 1); cobweb(ctx, 1280, 30, 1.6, -1);
}

function paintLive(ctx, t) {
  if (!flag('cupSeen')) { // cold teacup at the left setting
    ctx.beginPath(); ctx.ellipse(446, 556, 28, 7, 0, 0, 7); chunk(ctx, '#eef0f6', 3);
    ctx.beginPath(); ctx.moveTo(430, 528); ctx.lineTo(462, 528); ctx.quadraticCurveTo(460, 554, 446, 554); ctx.quadraticCurveTo(432, 554, 430, 528); chunk(ctx, '#f6f8fc', 3.5);
    ctx.beginPath(); ctx.ellipse(446, 528, 16, 4, 0, 0, 7); chunk(ctx, '#6a4a2a', 2.5);
    ctx.beginPath(); ctx.arc(465, 538, 7, -1.4, 1.4); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke();
  }
  if (!flag('cardSeen')) { poly(ctx, [[618, 560], [666, 558], [670, 576], [622, 580]], '#c8bea0', C.ink, 3); } // face down
  if (!flag('boxTaken')) {
    ctx.beginPath(); ctx.roundRect(1110, 400, 84, 40, 6); chunk(ctx, '#8a5a3a', 5);
    ctx.beginPath(); ctx.moveTo(1112, 402); ctx.lineTo(1120, 384); ctx.lineTo(1184, 384); ctx.lineTo(1192, 402); ctx.closePath(); chunk(ctx, '#a8744c', 4);
    ctx.fillStyle = C.brass; ctx.fillRect(1142, 416, 20, 6);
  }
  for (const x of [510, 770]) glow(ctx, x, 470, 24, '#9fe6d6', 0.07 + 0.03 * Math.sin(t * 2 + x)); // cold, unlit wicks
}

const paintFront = (ctx, t) => fogBand(ctx, 650, 50, t, 0.08, 8, '#a0b4d8', 14);
const actors = () => [];

const hotspots = () => [
  { id: 'card', name: 'Place card', verb: 'use', visible: !flag('cardSeen'), rect: [596, 534, 100, 56], stand: [640, 650], look: 'A place card on the middle plate, laid face down. Nobody lays a card face down by accident.', act: turnCard },
  { id: 'cup', name: 'Cold teacup', verb: 'use', visible: !flag('cupSeen'), rect: [410, 506, 76, 62], stand: [446, 650], look: 'A teacup at the left setting, cold as the grave and just as quiet.', act: takeCup },
  { id: 'box', name: 'Music box', verb: 'use', visible: !flag('boxTaken'), rect: [1096, 374, 112, 74], stand: [1130, 650], look: 'A walnut music box on the sideboard. Its winding socket is empty.', act: takeBox, use: { winkey: () => say('edda', 'The key would fit, but a music box wants carrying to someone who might know its tune.') } },
  { id: 'table', name: 'Dinner table', verb: 'look', rect: [190, 600, 910, 58], stand: [800, 662], look: 'A table laid for three: plates, cups, two candlesticks and thirty years of dust. The linen is not even yellow.', act: () => say('edda', 'Three places. One for Silas, one for his brother, one for a guest who never came. Someone keeps the house laid for a dinner that finished long ago.') },
  { id: 'window', name: 'Window', verb: 'look', rect: [540, 100, 210, 290], stand: [640, 650], look: 'A tall window. Outside the moon sits on a fog that does not move.', act: () => say('edda', 'The fog out there has not moved since I arrived. Marrowgate keeps its own weather.') },
  { id: 'foyer', name: 'Foyer', verb: 'go', rect: [54, 316, 160, 284], stand: [170, 652], look: 'The arch back to the foyer.', act: () => goTo('foyer', 'diningRoom') },
];

export const diningRoom = {
  id: 'diningRoom', name: 'The Dining Room', bounds: { x0: 90, x1: 1190, y0: 660, y1: 690 },
  spawns: { foyer: [190, 664] }, focus: [640, 450], paintStatic, paintLive, paintFront, actors, hotspots,
};
