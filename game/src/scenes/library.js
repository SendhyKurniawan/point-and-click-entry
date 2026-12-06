// Scene 3, the library: dust on every spine but one, a dead hearth, the hidden drawer, and the locked study door.
import { C } from '../art/palette.js';
import { glow, poly, chunk, fogBand, light } from '../art/paintKit.js';
import { room, bookshelf, doorway, cobweb } from '../art/props.js';
import { drawHester } from '../art/hester.js';
import { flag, fx } from '../story/flags.js';
import { say } from '../ui/dialogue.js';
import { goTo } from '../engine/nav.js';
import { edda } from '../engine/stage.js';
import { lanternOnShelves, pullBook, takeStudyKey, openStudy } from '../story/puzzles.js';
import { talkToHester, useOnHester } from '../story/hesterMemory.js';

const HESTER = { x: 640, y: 656 };

function paintStatic(ctx) {
  room(ctx, { seed: 7, top: '#16303a', bot: '#27444e', wain: '#2c3040', wainLow: '#1a1c2a', floorA: '#2a2d36', floorB: '#3a3e48', stripe: '#a8e0d8' });
  doorway(ctx, 60, 340, 120, 256, '#2a3a60');
  bookshelf(ctx, 214, 150, 270, 440, 11);
  bookshelf(ctx, 800, 190, 220, 400, 13);
  // hearth: a mantel, a dark mirror, a dead fire
  ctx.beginPath(); ctx.roundRect(540, 330, 200, 266, 6); chunk(ctx, '#4a4658', 6);
  ctx.beginPath(); ctx.roundRect(574, 410, 132, 186, [50, 50, 0, 0]); ctx.fillStyle = '#04060c'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.fillStyle = '#2a2a30'; for (const [x, w] of [[590, 50], [650, 46], [618, 40]]) { ctx.beginPath(); ctx.ellipse(x + w / 2, 580, w / 2, 9, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = C.ink; ctx.fillRect(520, 316, 240, 18); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(520, 316, 240, 4);
  ctx.beginPath(); ctx.ellipse(640, 220, 70, 92, 0, 0, 7); chunk(ctx, '#8a6a2a', 8);
  ctx.beginPath(); ctx.ellipse(640, 220, 58, 80, 0, 0, 7); ctx.fillStyle = '#1a2230'; ctx.fill();
  glow(ctx, 620, 190, 60, '#7fa0c8', 0.2);
  // study door
  ctx.beginPath(); ctx.roundRect(1070, 300, 130, 296, [65, 65, 0, 0]); chunk(ctx, '#4a3022', 7);
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 4; ctx.strokeRect(1088, 360, 94, 90); ctx.strokeRect(1088, 468, 94, 110);
  ctx.beginPath(); ctx.roundRect(1100, 440, 30, 34, 4); chunk(ctx, C.brass, 3); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(1115, 452, 4, 0, 7); ctx.fill();
  cobweb(ctx, 0, 30, 1.6, 1); cobweb(ctx, 1280, 30, 1.6, -1); cobweb(ctx, 540, 326, 0.7, 1);
}

function paintLive(ctx, t) {
  const pulled = flag('bookPulled');
  // the one book with no dust: a handled spine low on the left-hand shelf
  ctx.fillStyle = '#7a5a3a'; ctx.fillRect(284, pulled ? 446 : 430, 24, 62); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(284, pulled ? 446 : 430, 24, 62);
  ctx.fillStyle = C.brass; ctx.fillRect(288, (pulled ? 446 : 430) + 10, 16, 4);
  if (flag('shelfFound') && !pulled) light(ctx, 296, 462, 70, '#ffe0a0', 0.32 + 0.1 * Math.sin(t * 3));
  if (pulled) {
    ctx.beginPath(); ctx.roundRect(262, 516, 140, 36, 5); chunk(ctx, '#5a3a28', 5);
    ctx.fillStyle = C.brass; ctx.fillRect(318, 530, 28, 6);
    if (!flag('drawerEmptied')) { ctx.beginPath(); ctx.arc(300, 508, 7, 0, 7); chunk(ctx, '#f0c25a', 2.5); ctx.fillStyle = '#f0c25a'; ctx.fillRect(306, 505, 40, 6); }
  }
}

const paintFront = (ctx, t) => fogBand(ctx, 650, 50, t, 0.07, 9, '#a8c4cc', 10);

const actors = (env) => (flag('boxWound') && !flag('solved') ? [{
  y: HESTER.y, draw: (ctx, t) => drawHester(ctx, HESTER.x, HESTER.y, 1.2, edda.x > HESTER.x ? 1 : -1, env.speaker === 'hester' ? (Math.sin(t * 22) > 0 ? 1 : 0.2) : 0, t, 1),
}] : []);

const hesterUse = Object.fromEntries(['lantern', 'teacup', 'placecard', 'letter', 'ledger', 'musicbox'].map((i) => [i, () => useOnHester(i)]));

const hotspots = () => [
  { id: 'hester', name: 'Mrs Vane', verb: 'talk', visible: flag('boxWound') && !flag('solved'), rect: [566, 296, 150, 366], stand: [520, 660], look: 'Mrs Vane stands at the cold hearth, one hand lifted as if the tune were still in the room.', act: talkToHester, use: hesterUse },
  { id: 'book', name: 'Tide Tables', verb: 'use', visible: flag('shelfFound') && !flag('bookPulled'), rect: [270, 414, 52, 92], stand: [320, 652], look: 'The "Tide Tables of the Marrow Coast": the only spine in the house without dust.', act: pullBook },
  { id: 'drawer', name: 'Hidden drawer', verb: 'use', visible: flag('bookPulled'), rect: [250, 490, 164, 70], stand: [330, 656], look: 'A thin drawer behind the shelf. It was built to be found by someone who read the right book.', act: takeStudyKey },
  { id: 'shelves', name: 'Bookshelves', verb: 'look', rect: [214, 150, 270, 280], stand: [330, 656], look: 'Shelves to the ceiling: every spine furred with dust, gone grey like the rest of the house.', act: () => say('edda', 'Thirty years of dust on the spines. If anyone has touched one of these books lately, the dust will say so. A closer light would help.'), use: { lantern: lanternOnShelves } },
  { id: 'hearth', name: 'Dead hearth', verb: 'look', rect: [540, 420, 200, 180], stand: [640, 652], look: 'A hearth swept clean and never lit again. A sooty mirror above shows a small, tired inspector.', act: () => say('edda', 'The fire has been cold longer than I have been an inspector. The mirror gives me back a woman holding a lantern and trying not to look behind her.') },
  { id: 'studydoor', name: 'Study door', verb: 'use', rect: [1056, 288, 156, 312], stand: [1130, 654], look: () => (flag('studyOpen') ? 'The study door, unlocked at last.' : 'A locked door with a brass plate: "Study. Private." The keyhole is old and square.'), act: () => (flag('studyOpen') ? openStudy() : say('edda', 'Locked. A long iron key, I should think, kept where it will not be found by accident.')), use: { studykey: openStudy } },
  { id: 'foyer', name: 'Foyer', verb: 'go', rect: [48, 322, 144, 278], stand: [150, 656], look: 'The doorway back to the foyer.', act: () => goTo('foyer', 'library') },
];

export const library = {
  id: 'library', name: 'The Library', bounds: { x0: 90, x1: 1190, y0: 636, y1: 688 },
  spawns: { foyer: [170, 658], study: [1130, 658] }, focus: [640, 420], paintStatic, paintLive, paintFront, actors, hotspots,
};
