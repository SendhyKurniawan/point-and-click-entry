// Scene 1, the quay of Saltmere: Odile, the bait bucket, the dark lighthouse door, and paths to the shed and net rack.
import { C } from '../art/palette.js';
import { vGrad, glow, poly, chunk, seeded, stars, fogBand, beam } from '../art/paintKit.js';
import { lighthouse, planks, bucket, barrel, crate, flagMast, lampPost } from '../art/props.js';
import { drawOdile } from '../art/odile.js';
import { flag } from '../story/flags.js';
import { say } from '../ui/dialogue.js';
import { goTo } from '../engine/nav.js';
import { takeSprat, enterLighthouse } from '../story/puzzles.js';
import { talkToOdile, useOnOdile } from '../story/odileMemory.js';

const ODILE = { x: 700, y: 618 };
const odileScale = 1.1;

function paintStatic(ctx) {
  vGrad(ctx, 0, 440, [[0, '#08122a'], [0.5, '#1b3868'], [0.86, '#4d6e92'], [1, '#d09478']]);
  stars(ctx, 11, 120, 300);
  glow(ctx, 210, 140, 150, '#cfe6ff', 0.4);
  ctx.beginPath(); ctx.arc(210, 140, 34, 0, 7); ctx.fillStyle = '#eef6ff'; ctx.fill();
  ctx.beginPath(); ctx.arc(224, 132, 31, 0, 7); ctx.fillStyle = '#1c3a6a'; ctx.fill();
  poly(ctx, [[60, 440], [150, 418], [250, 424], [380, 438]], '#16324c');
  poly(ctx, [[820, 440], [930, 420], [1060, 428], [1200, 440]], '#16324c');
  vGrad(ctx, 438, 160, [[0, '#2b5272'], [0.5, '#143554'], [1, '#0a1e34']]);
  glow(ctx, 640, 442, 560, '#ff9a6a', 0.32, 0.12);
  const r = seeded(5);
  for (let i = 0; i < 90; i++) {
    const y = 446 + r() * 130, w = 18 + r() * 80 * ((y - 440) / 130 + 0.3);
    ctx.fillStyle = `rgba(190,225,240,${0.05 + r() * 0.14})`; ctx.fillRect(r() * 1280, y, w, 2 + (y - 440) / 70);
  }
  for (let i = 0; i < 14; i++) { ctx.fillStyle = `rgba(230,240,255,${0.25 - i * 0.012})`; ctx.fillRect(196 + r() * 26, 450 + i * 9, 18 + r() * 20, 3); }
  // moored boats
  poly(ctx, [[760, 505], [900, 505], [870, 540], [790, 540]], '#27394f', C.ink, 4);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(830, 505); ctx.lineTo(830, 410); ctx.stroke();
  poly(ctx, [[836, 420], [880, 495], [836, 495]], '#c9bfa6', C.ink, 3);
  poly(ctx, [[440, 530], [560, 530], [540, 556], [462, 556]], '#3a2c2c', C.ink, 4);
  // boat shed (left)
  poly(ctx, [[70, 600], [70, 440], [215, 372], [372, 440], [372, 600]], '#2b2330', C.ink, 5);
  poly(ctx, [[60, 448], [215, 366], [382, 448], [370, 462], [215, 388], [74, 462]], '#6b2a2a', C.ink, 4);
  ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (let x = 84; x < 370; x += 28) ctx.fillRect(x, 450, 3, 148);
  ctx.beginPath(); ctx.roundRect(94, 478, 56, 52, 5); chunk(ctx, '#ffcc72', 4);
  glow(ctx, 122, 505, 120, C.lamp, 0.55);
  ctx.beginPath(); ctx.roundRect(188, 490, 112, 110, [56, 56, 0, 0]); chunk(ctx, '#1a1622', 5);
  ctx.strokeStyle = '#4a3a30'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(244, 494); ctx.lineTo(244, 598); ctx.stroke();
  // lighthouse on the quay
  poly(ctx, [[900, 600], [930, 560], [1090, 560], [1124, 600]], '#2b3446', C.ink, 4);
  lighthouse(ctx, 1010, 585, 300, 140, 86);
  ctx.beginPath(); ctx.roundRect(982, 510, 56, 76, [28, 28, 0, 0]); chunk(ctx, '#4b2f22', 5);
  ctx.strokeStyle = C.brass; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(1028, 552, 5, 0, 7); ctx.stroke();
  // quay floor
  vGrad(ctx, 580, 220, [[0, '#2c2c3e'], [1, '#1a1622']]);
  planks(ctx, 592, 800, 3, '#3d3340', '#5e4a4c', 8);
  ctx.fillStyle = C.ink; ctx.fillRect(0, 588, 1280, 8);
  ctx.fillStyle = 'rgba(224,168,62,0.5)'; ctx.fillRect(0, 586, 1280, 3);
  for (const x of [40, 1100]) { ctx.beginPath(); ctx.roundRect(x, 560, 26, 38, 8); chunk(ctx, '#27324a', 4); }
  barrel(ctx, 1150, 690, 1, '#54402e'); barrel(ctx, 1224, 676, 0.9, '#54402e'); crate(ctx, 60, 640, 74, 62);
  lampPost(ctx, 590, 596, 210, true);
  glow(ctx, 590, 640, 300, C.lamp, 0.35, 0.28);
  glow(ctx, 160, 610, 200, C.lamp, 0.25, 0.3);
  bucket(ctx, 470, 676, 1.05);
}

function paintLive(ctx, t) {
  const r = seeded(9);
  for (let i = 0; i < 24; i++) { ctx.fillStyle = `rgba(210,235,250,${0.1 + 0.12 * Math.sin(t * 1.4 + i)})`; ctx.fillRect(((r() * 1280 + t * 6) % 1280), 450 + r() * 125, 30 + r() * 40, 2); }
  // the ferry, creeping closer in the fog
  const fx0 = 330 + Math.sin(t * 0.1) * 12;
  poly(ctx, [[fx0, 472], [fx0 + 110, 472], [fx0 + 92, 490], [fx0 + 14, 490]], '#1a2a44', C.ink, 3);
  poly(ctx, [[fx0 + 24, 472], [fx0 + 88, 472], [fx0 + 80, 452], [fx0 + 32, 452]], '#22365a', C.ink, 3);
  for (let i = 0; i < 4; i++) glow(ctx, fx0 + 40 + i * 14, 462, 22, C.lamp, 0.8);
  if (flag('lit') || flag('ended')) {
    glow(ctx, 1010, 262, 200, C.lamp, 0.85);
    ctx.beginPath(); ctx.roundRect(982, 234, 56, 46, 6); ctx.fillStyle = '#fff1c2'; ctx.fill();
    beam(ctx, 1010, 258, 3.14 + Math.sin(t * 0.55) * 0.55 - 0.1, 1100, 80, 0.5);
  }
  flagMast(ctx, 800, 590, 330, t);
  fogBand(ctx, 540, 60, t, 0.16, 3);
}

function paintFront(ctx, t) {
  fogBand(ctx, 650, 80, t, 0.15, 7, '#9fc3cc', 22);
  fogBand(ctx, 395, 110, t, 0.12, 12, '#c9dde0', 9);
}

const actors = (env) => [{
  y: ODILE.y,
  draw: (ctx, t) => drawOdile(ctx, ODILE.x, ODILE.y, odileScale, -1, env.speaker === 'odile' ? (Math.sin(t * 22) > 0 ? 1 : 0.2) : 0, !flag('scarfGot'), t),
}];

const hotspots = () => [
  { id: 'odile', name: 'Odile', verb: 'talk', rect: [622, 338, 170, 290], stand: [560, 650], look: 'Harbourmistress Odile: broad coat, bright pipe, and one gull who has never once left her hat.', act: talkToOdile,
    use: { spectacles: () => useOnOdile('spectacles'), sprat: () => useOnOdile('sprat'), pole: () => say('pim', 'Poking the harbourmistress would be unwise. She has a gull and a temper.') } },
  { id: 'door', name: 'Lighthouse door', verb: 'use', rect: [972, 500, 76, 92], stand: [1010, 625], look: () => (flag('hasKey') ? 'The door of the dark lighthouse. I have the key now.' : 'The lighthouse door: oak, iron bands, locked tight.'),
    act: () => (flag('hasKey') ? enterLighthouse() : say('pim', flag('told') ? 'Locked. Odile will not give the key until she can read her flags.' : 'Locked. Odile has the key, and she is standing right there.')),
    use: { key: enterLighthouse } },
  { id: 'bucket', name: 'Bait bucket', verb: 'use', rect: [424, 598, 96, 80], stand: [470, 672], look: 'A bucket of sprats, silver and slightly alarmed.', act: takeSprat },
  { id: 'mast', name: 'Ferry flags', verb: 'look', rect: [770, 262, 110, 330], stand: [820, 640], look: () => (flag('gaveSpecs') ? 'Nine bells and a blue pennant. The Wren is waiting for a light.' : 'The ferry flags: a code I cannot read. Odile could, if she had her spectacles.') },
  { id: 'shed', name: 'Boat shed', verb: 'go', rect: [188, 490, 116, 112], stand: [250, 630], look: 'The boat shed. It smells of tar and good intentions.', act: () => goTo('boatShed', 'door') },
  { id: 'rack', name: 'Net rack', verb: 'go', rect: [1136, 560, 140, 140], stand: [1150, 650], look: 'The path to the net rack, where the nets dry.', act: () => goTo('netRack', 'path') },
];

export const quay = {
  id: 'quay', name: 'The Quay', bounds: { x0: 90, x1: 1190, y0: 604, y1: 694 },
  spawns: { start: [430, 650], shed: [250, 640], path: [1130, 656], hatch: [1010, 628] },
  focus: [980, 400], paintStatic, paintLive, paintFront, actors, hotspots,
};
