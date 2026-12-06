// Scene 4, the lamp room: a great fogged lens, a dry lamp, a telescope. Fill, wipe, light, and the ending plays here.
import { C } from '../art/palette.js';
import { vGrad, glow, poly, chunk, seeded, stars, beam, fogBand } from '../art/paintKit.js';
import { planks } from '../art/props.js';
import { drawOdile } from '../art/odile.js';
import { flag, fx } from '../story/flags.js';
import { say } from '../ui/dialogue.js';
import { goTo } from '../engine/nav.js';
import { fillLamp, wipeLens, lightLamp, lampHint } from '../story/puzzles.js';

const LENS = { x: 640, y: 330 };

function paintStatic(ctx) {
  vGrad(ctx, 0, 800, [[0, '#0b1224'], [1, '#141a2c']]);
  // windows onto the night bay
  vGrad(ctx, 110, 400, [[0, '#08122a'], [0.55, '#183a66'], [1, '#6a7f96']], 90, 1100);
  stars(ctx, 14, 80, 300);
  glow(ctx, 1000, 190, 120, '#cfe6ff', 0.35);
  vGrad(ctx, 392, 118, [[0, '#2a5070'], [1, '#0b2036']], 90, 1100);
  const r = seeded(41);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(190,225,240,${0.06 + r() * 0.12})`; ctx.fillRect(100 + r() * 1080, 396 + r() * 110, 20 + r() * 70, 2); }
  for (let i = 0; i <= 5; i++) { const x = 90 + i * 220; ctx.fillStyle = C.ink; ctx.fillRect(x - 12, 100, 24, 420); ctx.fillStyle = C.brass; ctx.fillRect(x - 4, 100, 5, 420); }
  ctx.fillStyle = C.ink; ctx.fillRect(70, 96, 1140, 20); ctx.fillRect(70, 506, 1140, 20);
  ctx.fillStyle = C.brass; ctx.fillRect(70, 110, 1140, 4); ctx.fillRect(70, 506, 1140, 4);
  // lower wall and floor
  vGrad(ctx, 526, 80, [[0, '#2a2030'], [1, '#17111e']]);
  for (let x = 90; x < 1200; x += 110) { ctx.fillStyle = 'rgba(224,168,62,0.25)'; ctx.fillRect(x, 540, 4, 40); }
  planks(ctx, 580, 800, 23, '#3a2e33', '#54424a', 7);
  ctx.fillStyle = C.ink; ctx.fillRect(0, 576, 1280, 8);
  // stair hatch (down)
  poly(ctx, [[70, 600], [220, 600], [260, 664], [40, 664]], '#0a0710', C.ink, 5);
  ctx.fillStyle = C.brass; for (let i = 0; i < 4; i++) ctx.fillRect(82 + i * 30, 620 + i * 3, 22, 6);
  // telescope
  ctx.save(); ctx.translate(110, 0);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 10;
  for (const dx of [-34, 34, 0]) { ctx.beginPath(); ctx.moveTo(248, 480); ctx.lineTo(248 + dx, 600); ctx.stroke(); }
  ctx.beginPath(); ctx.roundRect(148, 400, 190, 46, 16); chunk(ctx, C.brass, 5);
  ctx.beginPath(); ctx.roundRect(300, 394, 56, 58, 10); chunk(ctx, '#8a6a2a', 5);
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(160, 408, 130, 8);
  ctx.restore();
  // lens pedestal
  ctx.beginPath(); ctx.roundRect(560, 470, 160, 106, 14); chunk(ctx, '#7a5a26', 6);
  ctx.fillStyle = C.brass; ctx.fillRect(572, 480, 136, 10);
}

function lens(ctx, clean, lit, t) {
  const { x, y } = LENS;
  ctx.save();
  ctx.beginPath(); ctx.ellipse(x, y, 142, 176, 0, 0, 7);
  const g = ctx.createRadialGradient(x - 30, y - 50, 10, x, y, 190);
  g.addColorStop(0, lit ? '#fff4c8' : '#bfe0e8'); g.addColorStop(1, lit ? '#ffb347' : '#3c6e80');
  chunk(ctx, g, 7);
  ctx.clip();
  ctx.strokeStyle = lit ? 'rgba(255,255,220,0.8)' : 'rgba(20,50,64,0.55)'; ctx.lineWidth = 4;
  for (let i = 1; i < 7; i++) { ctx.beginPath(); ctx.ellipse(x, y, 142 - i * 20, 176 - i * 24, 0, 0, 7); ctx.stroke(); }
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(x + i * 28, y - 176); ctx.lineTo(x + i * 20, y + 176); ctx.stroke(); }
  if (!clean) {
    ctx.fillStyle = 'rgba(205,215,220,0.72)'; ctx.fillRect(x - 150, y - 180, 300, 360);
    glow(ctx, x - 40, y - 60, 120, '#ffffff', 0.5);
    ctx.strokeStyle = 'rgba(80,100,110,0.35)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x - 110 + i * 38, y - 120 + (i % 2) * 40); ctx.quadraticCurveTo(x - 70 + i * 36, y, x - 100 + i * 40, y + 110); ctx.stroke(); }
  } else {
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(x, y, 118, 3.5, 4.4); ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(x - 78, y + 150, 156, 26, 8); chunk(ctx, C.brass, 5);
  ctx.beginPath(); ctx.roundRect(x - 78, y - 176, 156, 20, 8); chunk(ctx, C.brass, 5);
  if (lit) glow(ctx, x, y, 320 + Math.sin(t * 6) * 8, C.lamp, 0.9);
}

function paintLive(ctx, t) {
  const lit = flag('lit');
  if (lit) {
    for (const k of [0, Math.PI]) beam(ctx, LENS.x, LENS.y, k + t * 0.9, 1500, 120, 0.55);
    glow(ctx, 1000, 440, 100, C.lamp, 0.6, 0.4);
  }
  lens(ctx, flag('lensClean'), lit, t);
  // the lamp reservoir
  ctx.beginPath(); ctx.roundRect(594, 452, 92, 34, 10); chunk(ctx, flag('oilFilled') ? '#a8782a' : '#6a6a70', 5);
  ctx.beginPath(); ctx.roundRect(630, 428, 20, 28, 4); chunk(ctx, '#3a3a40', 4);
  if (flag('oilFilled')) glow(ctx, 640, 468, 38, C.lamp, 0.4);
  if (lit) { glow(ctx, 640, 420, 90, '#fff2c0', 1); ctx.beginPath(); ctx.moveTo(640, 424); ctx.quadraticCurveTo(662, 400, 640, 374); ctx.quadraticCurveTo(620, 400, 640, 424); chunk(ctx, '#ffe9a8', 3); }
  if (!lit) fogBand(ctx, 360, 120, t, 0.06, 4);
}

const paintFront = () => {};

const actors = (env) => (fx.odileUp || flag('ended') ? [{
  y: 650, draw: (ctx, t) => drawOdile(ctx, 1110, 650, 1.0, -1, env.speaker === 'odile' ? (Math.sin(t * 22) > 0 ? 1 : 0.2) : 0, !flag('scarfGot'), t),
}] : []);

const hotspots = () => [
  { id: 'lamp', name: 'Lamp', verb: 'use', rect: [588, 420, 104, 74], stand: [640, 628], look: lampHint, act: () => say('pim', lampHint()), use: { oilcan: fillLamp, pole: lightLamp } },
  { id: 'lens', name: flag('lensClean') ? 'Clear lens' : 'Fogged lens', verb: 'look', rect: [500, 150, 280, 270], stand: [560, 620], look: () => (flag('lensClean') ? 'The great lens, clear as a conscience.' : 'A great lens thick with fog. It wants a soft cloth, not a poke.'),
    use: { scarf: wipeLens }, visible: true },
  { id: 'scope', name: 'Telescope', verb: 'look', rect: [250, 380, 230, 220], stand: [330, 640], look: 'Through the brass telescope: a ferry, one deck-lantern, waiting for a light that has not come yet.', act: () => say('pim', 'The ferry out there is only a smear of lantern light. It is waiting. The Wren, by its flags.') },
  { id: 'odile', name: 'Odile', verb: 'talk', rect: [1040, 400, 140, 230], stand: [980, 650], visible: fx.odileUp || flag('ended'), look: 'Odile, out of breath and pretending she is not.',
    act: () => say('odile', 'Stay as long as you like, lamplighter. The Wren is coming in, and the beam is yours.') },
  { id: 'stair', name: 'Stair down', verb: 'go', rect: [30, 624, 240, 66], stand: [260, 660], look: 'The stair spirals back down to the quay.', act: () => goTo('quay', 'hatch') },
];

export const lampRoom = {
  id: 'lampRoom', name: 'The Lamp Room', bounds: { x0: 120, x1: 1050, y0: 604, y1: 694 },
  spawns: { hatch: [300, 654] }, focus: [640, 330], paintStatic, paintLive, paintFront, actors, hotspots,
};
