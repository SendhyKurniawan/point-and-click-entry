// Scene 4, the study: Ambrose's unsent letter, the ledger of debts, the panel with a straight seam, and the deduction board.
import { C } from '../art/palette.js';
import { vGrad, glow, poly, chunk, fogBand, light } from '../art/paintKit.js';
import { room, window_, moonSpill, chair, doorway, cobweb } from '../art/props.js';
import { drawHester } from '../art/hester.js';
import { flag, fx } from '../story/flags.js';
import { say } from '../ui/dialogue.js';
import { goTo } from '../engine/nav.js';
import { edda } from '../engine/stage.js';
import { takeLetter, takeLedger, lookPanel, useBoard } from '../story/puzzles.js';
import { talkToHester } from '../story/hesterMemory.js';

const HESTER = { x: 400, y: 660 };

function paintStatic(ctx) {
  room(ctx, { seed: 9, top: '#1e2646', bot: '#33406c', wain: '#37293e', wainLow: '#201828', floorA: '#2c2536', floorB: '#3e3550', stripe: '#a0b8f0' });
  window_(ctx, 500, 120, 150, 240); moonSpill(ctx, 470, 190, 0.2);
  // panelling with a seam too straight to be an accident
  ctx.beginPath(); ctx.rect(80, 150, 270, 440); chunk(ctx, '#4c3428', 6);
  for (const x of [80, 170, 260]) { ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 4; ctx.strokeRect(x + 10, 170, 70, 400); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.strokeRect(x + 13, 173, 70, 400); }
  // corkboard
  ctx.beginPath(); ctx.roundRect(868, 190, 310, 290, 8); chunk(ctx, '#6a4a30', 8);
  ctx.beginPath(); ctx.rect(884, 206, 278, 258); ctx.fillStyle = '#9a7048'; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  for (const [x, y, w, h, a] of [[900, 224, 70, 86, -0.06], [1000, 232, 82, 70, 0.05], [1100, 222, 50, 96, -0.03], [920, 340, 90, 100, 0.04], [1040, 350, 100, 90, -0.04]]) { ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(a); ctx.fillStyle = '#e8dec0'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 2; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.fillStyle = '#7a6a50'; for (let i = 0; i < 4; i++) ctx.fillRect(-w / 2 + 8, -h / 2 + 14 + i * 14, w - 20, 3); ctx.restore(); }
  ctx.strokeStyle = 'rgba(160,30,50,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(940, 230); ctx.lineTo(1040, 280); ctx.lineTo(1130, 240); ctx.lineTo(970, 380); ctx.lineTo(1090, 395); ctx.stroke();
  for (const [x, y] of [[940, 230], [1040, 280], [1130, 240], [970, 380], [1090, 395]]) { ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); chunk(ctx, '#d04a58', 2); }
  chair(ctx, 560, 560, 1.25, '#3a4a78');
  // the desk
  poly(ctx, [[320, 528], [820, 528], [866, 572], [276, 572]], '#6a4630', C.ink, 5);
  poly(ctx, [[276, 572], [866, 572], [862, 656], [280, 656]], '#4a3024', C.ink, 5);
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 3; ctx.strokeRect(300, 586, 160, 56); ctx.strokeRect(690, 586, 160, 56);
  ctx.fillStyle = C.brass; ctx.fillRect(372, 610, 28, 6); ctx.fillRect(762, 610, 28, 6);
  ctx.beginPath(); ctx.roundRect(738, 480, 44, 48, 6); chunk(ctx, '#2a4a3a', 4); // banker's lamp, unlit
  ctx.beginPath(); ctx.moveTo(718, 480); ctx.lineTo(802, 480); ctx.lineTo(786, 456); ctx.lineTo(734, 456); ctx.closePath(); chunk(ctx, '#2a4a3a', 4);
  doorway(ctx, 1196, 330, 70, 266, '#2a3a60');
  cobweb(ctx, 0, 30, 1.6, 1); cobweb(ctx, 1280, 30, 1.6, -1);
}

function paintLive(ctx, t) {
  if (!flag('letterSeen')) { poly(ctx, [[420, 534], [496, 532], [502, 552], [424, 556]], '#e9dcb8', C.ink, 3); ctx.beginPath(); ctx.arc(462, 544, 5, 0, 7); ctx.fillStyle = '#8a2a3a'; ctx.fill(); }
  if (!flag('ledgerSeen')) { poly(ctx, [[600, 530], [690, 528], [696, 556], [606, 558]], '#3a4a6a', C.ink, 4); ctx.fillStyle = C.brass; ctx.fillRect(600, 530, 10, 28); }
  if (flag('solved')) { // three cards pinned to the board, one for each answer
    ctx.font = 'bold 21px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    [['WHO: AMBROSE', 904, 218], ['HOW: THE TEA', 1030, 300], ['WHY: DEBTS', 1000, 418]].forEach(([s, x, y]) => { ctx.save(); ctx.translate(x + 60, y + 18); ctx.rotate(-0.04); ctx.fillStyle = '#f8f0d0'; ctx.fillRect(-64, -18, 128, 36); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.strokeRect(-64, -18, 128, 36); ctx.fillStyle = '#7a1a2a'; ctx.fillText(s, 0, 1); ctx.restore(); });
  }
  const r = fx.reveal;
  if (r > 0) { // the panel slides aside onto a small sealed room, thick with undisturbed dust
    const w = 150 * r;
    ctx.save(); ctx.beginPath(); ctx.rect(200, 170, w, 400); ctx.clip();
    vGrad(ctx, 170, 400, [[0, '#26344a'], [1, '#141a28']], 200, 150);
    glow(ctx, 270, 330, 140, '#b8e8e0', 0.22 * r);
    ctx.beginPath(); ctx.roundRect(214, 430, 54, 80, 6); chunk(ctx, '#2a2e40', 4); // a covered chair
    ctx.beginPath(); ctx.rect(290, 250, 40, 56); chunk(ctx, '#1a1a22', 4); ctx.fillStyle = 'rgba(180,170,140,0.5)'; ctx.fillRect(296, 256, 28, 40); // a portrait turned to the wall
    ctx.fillStyle = 'rgba(190,200,210,0.14)'; ctx.fillRect(200, 170, 150, 400);
    ctx.restore();
    ctx.beginPath(); ctx.rect(200 + w, 170, 150 - w, 400); ctx.fillStyle = '#4c3428'; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.stroke();
  }
}

const paintFront = (ctx, t) => fogBand(ctx, 650, 50, t, 0.07, 12, '#a0b0d8', 10);

const actors = (env) => (flag('solved') ? [{
  y: HESTER.y, draw: (ctx, t) => drawHester(ctx, HESTER.x, HESTER.y, 1.2, edda.x > HESTER.x ? 1 : -1, env.speaker === 'hester' ? (Math.sin(t * 22) > 0 ? 1 : 0.2) : 0, t, 1),
}] : []);

const hotspots = () => [
  { id: 'hester', name: 'Mrs Vane', verb: 'talk', visible: flag('solved'), rect: [326, 296, 150, 372], stand: [470, 664], look: 'Mrs Vane, standing in the study doorway for the first time in thirty years.', act: talkToHester },
  { id: 'letter', name: 'Unsent letter', verb: 'use', visible: !flag('letterSeen'), rect: [404, 506, 118, 58], stand: [460, 664], look: 'A folded letter under the blotter, wax seal unbroken. The hand is a gentleman\'s.', act: takeLetter },
  { id: 'ledger', name: 'Ledger of debts', verb: 'use', visible: !flag('ledgerSeen'), rect: [584, 504, 126, 62], stand: [650, 664], look: 'A blue ledger with brass corners, lying open to a page of red ink.', act: takeLedger },
  { id: 'panel', name: 'Wall panel', verb: 'look', rect: [80, 150, 270, 440], stand: [250, 664], look: () => (flag('solved') ? 'The panel stands open on a small sealed room, thick with undisturbed dust.' : 'Oak panelling with one seam too straight to be an accident.'), act: lookPanel },
  { id: 'board', name: 'Deduction board', verb: 'use', rect: [868, 190, 310, 290], stand: [1010, 664], look: 'A corkboard with pins, papers and red string: a wall for thinking aloud against.', act: useBoard },
  { id: 'desk', name: 'Desk', verb: 'look', rect: [276, 440, 590, 220], stand: [740, 666], look: 'A large desk, orderly in the way a man is orderly when he is afraid.', act: () => say('edda', 'A desk kept tidy by a man who knew he was being watched. Whatever Silas feared, he wrote it down and hid it in plain sight.') },
  { id: 'library', name: 'Library', verb: 'go', rect: [1176, 316, 104, 284], stand: [1150, 664], look: 'The door back to the library.', act: () => goTo('library', 'study') },
];

export const study = {
  id: 'study', name: 'The Study', bounds: { x0: 90, x1: 1190, y0: 660, y1: 690 },
  spawns: { door: [1130, 664] }, focus: [640, 420], paintStatic, paintLive, paintFront, actors, hotspots,
};
