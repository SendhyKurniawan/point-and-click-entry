// Scene 2, where the nets dry: a gull named Mortimer sits on Odile's spectacles. Poke him or buy him off with a sprat.
import { C } from '../art/palette.js';
import { vGrad, glow, poly, chunk, seeded, stars, fogBand } from '../art/paintKit.js';
import { barrel, gullShape } from '../art/props.js';
import { drawItem } from '../art/itemIcons.js';
import { flag, fx } from '../story/flags.js';
import { say } from '../ui/dialogue.js';
import { goTo } from '../engine/nav.js';
import { pokeGull, feedGull, takeSpecs } from '../story/puzzles.js';

function netMesh(ctx, x, y, w, h, sag) {
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w - 14, y + h); ctx.quadraticCurveTo(x + w / 2, y + h + sag, x + 14, y + h); ctx.closePath();
  ctx.fillStyle = 'rgba(30,60,64,0.5)'; ctx.fill(); ctx.clip();
  ctx.strokeStyle = 'rgba(190,220,200,0.6)'; ctx.lineWidth = 2;
  for (let i = -h; i < w + h; i += 17) { ctx.beginPath(); ctx.moveTo(x + i, y); ctx.lineTo(x + i + h, y + h + 20); ctx.moveTo(x + i + h, y); ctx.lineTo(x + i, y + h + 20); ctx.stroke(); }
  ctx.restore();
  for (let i = 0; i < w; i += 40) { ctx.beginPath(); ctx.arc(x + 12 + i, y + 6, 7, 0, 7); chunk(ctx, C.lamp, 2.5); }
}

function paintStatic(ctx) {
  vGrad(ctx, 0, 420, [[0, '#0a1530'], [0.6, '#254a74'], [1, '#c98a78']]);
  stars(ctx, 4, 90, 260);
  glow(ctx, 900, 150, 130, '#cfe6ff', 0.3);
  vGrad(ctx, 410, 170, [[0, '#2a5070'], [1, '#0b2036']]);
  glow(ctx, 640, 414, 600, '#ff9a6a', 0.28, 0.1);
  const r = seeded(21);
  for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(190,225,240,${0.06 + r() * 0.12})`; ctx.fillRect(r() * 1280, 420 + r() * 150, 20 + r() * 70, 2); }
  vGrad(ctx, 560, 240, [[0, '#4a4640'], [1, '#2a2622']]);
  for (let i = 0; i < 160; i++) { ctx.beginPath(); ctx.ellipse(r() * 1280, 570 + r() * 230, 5 + r() * 20, 3 + r() * 8, 0, 0, 7); ctx.fillStyle = `rgba(${90 + r() * 70},${85 + r() * 60},${75 + r() * 50},0.45)`; ctx.fill(); }
  ctx.fillStyle = C.ink; ctx.fillRect(0, 556, 1280, 8);
  // the drying rack
  for (const px of [190, 570]) { ctx.beginPath(); ctx.roundRect(px - 14, 250, 28, 330, 8); chunk(ctx, '#6a4630', 5); ctx.fillStyle = 'rgba(255,190,110,0.2)'; ctx.fillRect(px + 4, 256, 6, 318); }
  ctx.beginPath(); ctx.roundRect(160, 238, 440, 22, 8); chunk(ctx, '#7a5236', 5);
  netMesh(ctx, 210, 262, 170, 230, 36); netMesh(ctx, 395, 262, 160, 190, 30);
  // mooring post and crab pots
  ctx.beginPath(); ctx.roundRect(672, 456, 58, 146, [14, 14, 6, 6]); chunk(ctx, '#74503a', 5);
  ctx.fillStyle = 'rgba(255,190,110,0.22)'; ctx.fillRect(712, 464, 8, 130);
  ctx.strokeStyle = '#d9b27a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(672, 520); ctx.lineTo(730, 538); ctx.stroke();
  for (const [x, y, s] of [[940, 600, 1], [1040, 604, 1.1], [990, 530, 0.9]]) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.ellipse(0, 4, 60, 10, 0, 0, 7); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-58, 0); ctx.quadraticCurveTo(-58, -92, 0, -92); ctx.quadraticCurveTo(58, -92, 58, 0); ctx.closePath(); chunk(ctx, '#9a7c4a', 5);
    ctx.strokeStyle = 'rgba(40,24,10,0.55)'; ctx.lineWidth = 2.5;
    for (let i = -48; i <= 48; i += 16) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.quadraticCurveTo(i * 0.7, -50, i * 0.2, -90); ctx.stroke(); }
    ctx.restore();
  }
  barrel(ctx, 1190, 690, 1.05, '#4c3a2c');
  // lantern on the rack
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(480, 260); ctx.lineTo(480, 300); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(464, 298, 32, 40, 6); chunk(ctx, '#ffd27a', 4);
  glow(ctx, 480, 320, 150, C.lamp, 0.8);
  // path back to the quay
  poly(ctx, [[0, 600], [140, 580], [170, 700], [0, 720]], '#3a3430', C.ink, 4);
}

function paintLive(ctx, t) {
  fogBand(ctx, 500, 70, t, 0.15, 5);
  if (!flag('hasSpecs')) {
    glow(ctx, 702, 448, 50 + Math.sin(t * 3) * 6, '#ffffff', flag('gullGone') ? 0.7 : 0.25);
    drawItem(ctx, 'spectacles', 702, flag('gullGone') ? 440 : 452, flag('gullGone') ? 64 : 48);
  }
  const flap = fx.gullFlap > 0 ? Math.abs(Math.sin(t * 30)) : 0;
  if (!flag('gullGone')) gullShape(ctx, 698, 422 - flap * 14, 1.4, flap);
  else gullShape(ctx, 990, 432 + Math.sin(t * 2) * 2, 1.15, 0);
}

const paintFront = (ctx, t) => fogBand(ctx, 640, 90, t, 0.16, 8, '#9fc3cc', 20);

const hotspots = () => [
  { id: 'gull', name: 'Gull', verb: 'look', rect: [650, 376, 104, 96], stand: [640, 640], visible: !flag('gullGone'), look: 'Mortimer, a gull with the confidence of a bishop. Something shiny peeks out from under him.',
    act: () => say('pim', 'He is sitting on something shiny. A stick would not be polite. Something tasty might be.'),
    use: { pole: pokeGull, sprat: feedGull } },
  { id: 'specs', name: 'Spectacles', verb: 'use', rect: [664, 408, 82, 66], stand: [650, 636], visible: flag('gullGone') && !flag('hasSpecs'), look: "Odile's spectacles, safe at last.", act: takeSpecs },
  { id: 'nets', name: 'Drying nets', verb: 'look', rect: [196, 232, 372, 270], stand: [380, 618], look: 'Nets hung to dry, each knot tied by someone who was thinking of dinner. No spectacles in here.' },
  { id: 'pots', name: 'Crab pots', verb: 'look', rect: [880, 432, 220, 190], stand: [820, 640], look: 'Crab pots, stacked. One crab is looking at me through the wicker. We understand each other.' },
  { id: 'quay', name: 'Back to the quay', verb: 'go', rect: [0, 560, 156, 150], stand: [190, 650], look: 'The path back to the quay and the dark lighthouse.', act: () => goTo('quay', 'rack'), },
];

const actors = () => [];

export const netRack = {
  id: 'netRack', name: 'The Net Rack', bounds: { x0: 160, x1: 1130, y0: 606, y1: 694 },
  spawns: { path: [220, 650] }, focus: [700, 440], paintStatic, paintLive, paintFront, actors, hotspots,
};
