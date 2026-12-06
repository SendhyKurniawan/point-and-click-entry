// Scene 1, the foyer: Hester by the stopped clock, the scratched portrait, the banging front door, the stair into the dark.
import { C } from '../art/palette.js';
import { vGrad, glow, poly, chunk, seeded, light, fogBand } from '../art/paintKit.js';
import { room, grandClock, clockScratches, portrait, doorway, cobweb, moonSpill } from '../art/props.js';
import { drawHester } from '../art/hester.js';
import { flag, fx } from '../story/flags.js';
import { say } from '../ui/dialogue.js';
import { goTo } from '../engine/nav.js';
import { edda } from '../engine/stage.js';
import { shutDoor, openClock, lanternOnClock, lanternOnPortrait } from '../story/puzzles.js';
import { talkToHester, useOnHester } from '../story/hesterMemory.js';

const HESTER = { x: 462, y: 650 };

function paintStatic(ctx) {
  room(ctx, { seed: 3, top: '#1a2a54', bot: '#2c4272', wain: '#2d3a60', wainLow: '#1b2442', floorA: '#2a2a40', floorB: '#3c3a58' });
  ctx.beginPath(); ctx.ellipse(640, 664, 440, 56, 0, 0, 7); ctx.fillStyle = 'rgba(106,42,62,0.75)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(217,162,60,0.55)'; ctx.stroke();
  doorway(ctx, 70, 330, 130, 266, '#3a3050');
  grandClock(ctx, 320, 596, 340);
  portrait(ctx, 480, 250, 128, 176, true);
  doorway(ctx, 664, 360, 110, 236, '#2c4a48');
  // the stair, rising right into the dark
  vGrad(ctx, 150, 340, [[0, '#02040a'], [1, 'rgba(2,4,10,0)']], 800, 220);
  for (let i = 0; i < 8; i++) { const x = 830 + i * 18, y = 596 - i * 26; ctx.fillStyle = i % 2 ? '#3a3248' : '#4a4058'; ctx.fillRect(x, y - 26, 150 - i * 18 + 20, 26); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(x, y - 26, 150 - i * 18 + 20, 4); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(x, y - 4, 150 - i * 18 + 20, 4); }
  ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(822, 500); ctx.lineTo(984, 262); ctx.stroke();
  ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(822, 498); ctx.lineTo(984, 260); ctx.stroke();
  for (let i = 0; i < 7; i++) { const x = 830 + i * 22, y = 596 - i * 28; ctx.fillStyle = '#5a4430'; ctx.fillRect(x, y - 100 - i * 4 + 10, 4, 90); }
  doorway(ctx, 1020, 250, 160, 346, '#5a78a8');
  cobweb(ctx, 0, 30, 1.6, 1); cobweb(ctx, 1280, 30, 1.6, -1); cobweb(ctx, 214, 316, 0.8, 1);
  ctx.fillStyle = C.ink; ctx.fillRect(624, 600, 20, 8);
}

function paintLive(ctx, t) {
  // the front door: outside is cold moonlit mist; the leaf swings in the wind until it is shut
  const shut = flag('doorShut'), ang = shut ? 0 : 0.18 + 0.7 * Math.abs(Math.sin(t * 1.3)) ** 3;
  ctx.save(); ctx.beginPath(); ctx.roundRect(1020, 250, 160, 346, [80, 80, 0, 0]); ctx.clip();
  if (!shut) { vGrad(ctx, 250, 346, [[0, '#2c4a80'], [0.6, '#7090c0'], [1, '#a8c0dc']], 1020, 160); glow(ctx, 1120, 400, 90, '#dbe9ff', 0.4); }
  const free = 1020 + 160 * Math.cos(ang), sk = 16 * Math.sin(ang);
  poly(ctx, [[1020, 250], [free, 250 - sk * 0.5], [free, 596 + sk], [1020, 596]], '#4a3022', C.ink, 5);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 3; ctx.strokeRect(1034, 280, (free - 1020) * 0.8, 120); ctx.strokeRect(1034, 420, (free - 1020) * 0.8, 150);
  ctx.beginPath(); ctx.arc(free - 14, 430, 6, 0, 7); ctx.fillStyle = C.brass; ctx.fill();
  ctx.restore();
  if (!shut) {
    moonSpill(ctx, 1010 - 40, 130, 0.22);
    const r = seeded(4);
    for (let i = 0; i < 9; i++) { const x = 1100 - ((t * 150 + r() * 900) % 760), y = 590 + Math.sin(t * 2 + i) * 30 + r() * 80; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + i); ctx.fillStyle = 'rgba(190,150,70,0.8)'; ctx.beginPath(); ctx.ellipse(0, 0, 7, 3, 0, 0, 7); ctx.fill(); ctx.restore(); }
  }
  if (flag('clockSeen')) { clockScratches(ctx, 320, 596); light(ctx, 300, 480, 70, '#ffe0a0', 0.18); }
  if (flag('clockOpen')) { ctx.fillStyle = 'rgba(2,4,10,0.85)'; ctx.fillRect(284, 440, 72, 120); poly(ctx, [[356, 440], [392, 424], [392, 548], [356, 560]], '#5c3c2a', C.ink, 4); }
  if (flag('portraitSeen')) light(ctx, 544, 340, 90, '#ffe0a0', 0.12);
}

function paintFront(ctx, t) {
  fogBand(ctx, 650, 60, t, flag('doorShut') ? 0.05 : 0.13, 6, '#9fb4d8', 20);
}

const actors = (env) => (flag('boxWound') || flag('solved') ? [] : [{
  y: HESTER.y, draw: (ctx, t) => drawHester(ctx, HESTER.x, HESTER.y, 1.2, edda.x > HESTER.x ? 1 : -1, env.speaker === 'hester' ? (Math.sin(t * 22) > 0 ? 1 : 0.2) : 0, t, fx.flicker > 0 ? 0.15 + 0.85 * (1 - fx.flicker) * (0.6 + 0.4 * Math.sin(t * 40)) : 1),
}]);

const hesterUse = Object.fromEntries(['lantern', 'teacup', 'placecard', 'letter', 'ledger', 'musicbox'].map((i) => [i, () => useOnHester(i)]));

const hotspots = () => [
  { id: 'hester', name: 'Mrs Vane', verb: 'talk', visible: !flag('boxWound') && !flag('solved'), rect: [396, 296, 130, 364], stand: [575, 656], look: 'Mrs Hester Vane, the housekeeper, pale as breath on a window, her candle never burning down.', act: talkToHester, use: hesterUse },
  { id: 'clock', name: 'Grandfather clock', verb: 'use', rect: [244, 236, 152, 360], stand: [300, 658], look: () => (flag('clockOpen') ? 'The grandfather clock, stopped at 3:17, its case open and empty.' : 'The grandfather clock, stopped at seventeen minutes past three. Its case latch is a smudge in the dust.'), act: openClock, use: { lantern: lanternOnClock } },
  { id: 'portrait', name: 'Portrait', verb: 'look', rect: [462, 236, 164, 244], stand: [545, 640], look: 'A dusty portrait of a man whose name plate has been scratched almost clean away.', act: () => say('edda', 'A man in dark oils, eyes painted to follow you. The name plate under him has been scratched until only the first letter is left.'), use: { lantern: lanternOnPortrait } },
  { id: 'library', name: 'Library', verb: 'go', rect: [650, 344, 138, 252], stand: [724, 650], look: 'A tall door to the library, ajar by a hand\'s width.', act: () => goTo('library', 'foyer') },
  { id: 'stair', name: 'Staircase', verb: 'look', rect: [816, 262, 180, 336], stand: [800, 654], look: 'The staircase climbs into a dark so thick it looks painted on.', act: () => say('edda', 'The stair goes up into nothing. Nothing up there is going to help me tonight; the answers are down here with the dust.') },
  { id: 'door', name: 'Front door', verb: 'use', rect: [1006, 236, 190, 362], stand: [1040, 654], look: () => (flag('doorShut') ? 'The front door, barred. The hall has stopped holding its breath.' : 'The front door, banging in its frame. Every bang shakes the candle in Mrs Vane\'s hand.'), act: shutDoor },
  { id: 'dining', name: 'Dining room', verb: 'go', rect: [54, 316, 160, 284], stand: [180, 652], look: 'The arch to the dining room. A cold thread of air comes through it, smelling of candle wax.', act: () => goTo('diningRoom', 'foyer') },
];

export const foyer = {
  id: 'foyer', name: 'The Foyer', bounds: { x0: 90, x1: 1190, y0: 616, y1: 688 },
  spawns: { start: [600, 660], diningRoom: [190, 656], library: [724, 656], study: [724, 656] }, focus: [640, 420], paintStatic, paintLive, paintFront, actors, hotspots,
};
