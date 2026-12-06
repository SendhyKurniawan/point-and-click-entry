// Scene 3, the boat shed: warm lantern light, an upturned boat, and a cupboard whose latch is rusted shut (use the pole as a lever).
import { C } from '../art/palette.js';
import { vGrad, glow, poly, chunk, seeded, stars, fogBand } from '../art/paintKit.js';
import { planks } from '../art/props.js';
import { drawItem } from '../art/itemIcons.js';
import { flag } from '../story/flags.js';
import { say } from '../ui/dialogue.js';
import { goTo } from '../engine/nav.js';
import { openLatch, takeOil } from '../story/puzzles.js';

function lantern(ctx, x, y) {
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x, y); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(x - 18, y, 36, 46, 7); chunk(ctx, '#ffd783', 4);
  glow(ctx, x, y + 24, 260, C.lamp, 0.85);
}

function paintStatic(ctx) {
  vGrad(ctx, 0, 620, [[0, '#2a1a12'], [1, '#5a3a28']]);
  const r = seeded(31);
  for (let x = 0; x < 1280; x += 46) { ctx.fillStyle = `rgba(20,10,6,${0.35 + r() * 0.2})`; ctx.fillRect(x, 0, 4, 620); ctx.fillStyle = 'rgba(255,190,110,0.05)'; ctx.fillRect(x + 6, 0, 10, 620); }
  for (const y of [90, 200]) { ctx.beginPath(); ctx.roundRect(0, y, 1280, 26, 6); chunk(ctx, '#3a2418', 4); }
  // open doorway to the bay (left), the way back to the quay
  vGrad(ctx, 150, 410, [[0, '#0e1c3a'], [0.7, '#2a5078'], [1, '#c98a78']], 60, 360);
  stars(ctx, 8, 30, 140);
  vGrad(ctx, 440, 120, [[0, '#2a5070'], [1, '#0b2036']], 60, 360);
  ctx.beginPath(); ctx.rect(60, 150, 360, 410); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.fillStyle = '#4a3020'; ctx.fillRect(48, 140, 24, 430); ctx.fillRect(408, 140, 24, 430);
  // floor
  vGrad(ctx, 560, 240, [[0, '#2c1c14'], [1, '#150d09']]);
  planks(ctx, 580, 800, 17, '#3a2619', '#553724', 7);
  ctx.fillStyle = C.ink; ctx.fillRect(0, 574, 1280, 8);
  // upturned boat
  ctx.beginPath(); ctx.moveTo(470, 590); ctx.quadraticCurveTo(480, 400, 700, 392); ctx.quadraticCurveTo(920, 400, 940, 590); ctx.closePath(); chunk(ctx, '#2f5560', 6);
  ctx.strokeStyle = 'rgba(8,16,30,0.6)'; ctx.lineWidth = 4;
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(480 + i * 8, 590 - i * 12); ctx.quadraticCurveTo(700, 408 + i * 24, 930 - i * 8, 590 - i * 12); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,190,110,0.28)'; ctx.beginPath(); ctx.ellipse(780, 450, 150, 22, 0, 0, 7); ctx.fill();
  ctx.fillStyle = C.ink; ctx.fillRect(470, 584, 470, 12);
  // tools on the wall
  for (const [x, y] of [[480, 250], [560, 270], [640, 244]]) { ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 6, y + 110); ctx.stroke(); ctx.strokeStyle = '#a58a5e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 6, y + 110); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(760, 300, 36, 0, 7); chunk(ctx, '#b58a4a', 5); ctx.beginPath(); ctx.arc(760, 300, 16, 0, 7); ctx.fillStyle = '#3a2418'; ctx.fill();
  // cupboard
  ctx.beginPath(); ctx.roundRect(1010, 330, 150, 262, 8); chunk(ctx, '#6b4a30', 6);
  ctx.fillStyle = 'rgba(255,190,110,0.2)'; ctx.fillRect(1140, 340, 8, 244);
  lantern(ctx, 560, 120); lantern(ctx, 1040, 120);
}

function paintLive(ctx, t) {
  if (!flag('latchOpen')) {
    ctx.beginPath(); ctx.roundRect(1030, 350, 110, 222, 6); ctx.fillStyle = '#7e5a3a'; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.roundRect(1070, 455, 54, 22, 5); chunk(ctx, '#8a4a2a', 4);
    ctx.beginPath(); ctx.arc(1070, 466, 8, 0, 7); chunk(ctx, '#5a5a62', 3);
    glow(ctx, 1096, 466, 40 + Math.sin(t * 3) * 4, C.lamp, 0.25);
  } else {
    ctx.beginPath(); ctx.roundRect(1030, 350, 110, 222, 6); ctx.fillStyle = '#1a0f09'; ctx.fill();
    ctx.fillStyle = '#4a3020'; ctx.fillRect(1030, 460, 110, 10); ctx.fillRect(1030, 560, 110, 10);
    poly(ctx, [[1030, 350], [978, 372], [978, 548], [1030, 572]], '#7e5a3a', C.ink, 4);
    if (!flag('hasOil')) { glow(ctx, 1086, 480, 80, C.lamp, 0.4); drawItem(ctx, 'oilcan', 1086, 506, 76); }
  }
  fogBand(ctx, 120, 300, t, 0.1, 6);
}

const paintFront = () => {};
const actors = () => [];

const hotspots = () => [
  { id: 'latch', name: 'Stuck latch', verb: 'use', rect: [1052, 438, 84, 56], stand: [1010, 640], visible: !flag('latchOpen'), look: 'A rusted cupboard latch, stuck fast. Oil and a lever would help. Probably something long and strong.',
    act: () => say('pim', 'My hands cannot shift it. I need something long and strong to lean on.'), use: { pole: openLatch } },
  { id: 'oilcan', name: 'Oil can', verb: 'use', rect: [1040, 464, 96, 86], stand: [1040, 640], visible: flag('latchOpen') && !flag('hasOil'), look: 'A full can of lamp oil, right where lamplighters keep it.', act: takeOil },
  { id: 'boat', name: 'Upturned boat', verb: 'look', rect: [468, 392, 474, 200], stand: [700, 630], look: 'An upturned rowing boat, waiting for the spring. A family of spiders has already moved in.' },
  { id: 'tools', name: 'Tool wall', verb: 'look', rect: [456, 222, 340, 140], stand: [620, 620], look: 'Hooks, hammers and a ship wheel with no ship. Nothing here that would shift a rusted latch.' },
  { id: 'quay', name: 'Back to the quay', verb: 'go', rect: [64, 154, 350, 400], stand: [240, 650], look: 'The open doorway to the quay, framing the bay in blue.', act: () => goTo('quay', 'shed') },
];

export const boatShed = {
  id: 'boatShed', name: 'The Boat Shed', bounds: { x0: 130, x1: 1150, y0: 610, y1: 694 },
  spawns: { door: [260, 652] }, focus: [760, 420], paintStatic, paintLive, paintFront, actors, hotspots,
};
