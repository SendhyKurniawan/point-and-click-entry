// The stage: the current scene's cached painting, live layers, characters sorted by depth, Edda's lantern light, dust, grain and a quick fade.
import { state, touch } from '../story/flags.js';
import { SCENES } from '../scenes/registry.js';
import { makeWalker, snapTo, depthScale, stepWalker } from './walker.js';
import { drawEdda, lanternAt } from '../art/edda.js';
import { finish, light, beam, dust } from '../art/paintKit.js';
import { C } from '../art/palette.js';
import { setMusicScene } from '../audio/music.js';

export const edda = makeWalker(430, 650);
const cache = {};
let fade = 0;

export const scene = () => SCENES[state.scene];

export function enterScene(id, from) {
  state.scene = id;
  const s = scene(), spawn = s.spawns[from] || Object.values(s.spawns)[0];
  snapTo(edda, spawn[0], spawn[1]);
  edda.face = spawn[0] < 640 ? 1 : -1;
  fade = 1;
  setMusicScene(id);
  touch();
}

export function updateStage(dt) {
  fade = Math.max(0, fade - dt * 7);
  return stepWalker(edda, dt);
}

function backdrop(s) {
  if (!cache[s.id]) {
    const c = document.createElement('canvas'); c.width = 1280; c.height = 800;
    s.paintStatic(c.getContext('2d'));
    cache[s.id] = c;
  }
  return cache[s.id];
}

export function drawStage(ctx, t, env) {
  const s = scene(), sc = depthScale(s.bounds, edda.y);
  ctx.drawImage(backdrop(s), 0, 0);
  ctx.fillStyle = 'rgba(3,6,18,0.34)'; ctx.fillRect(0, 0, 1280, 800); // ambient floor: the room is dim, the people are not
  s.paintLive(ctx, t);
  const talk = env.speaker === 'edda' ? (Math.sin(t * 22) > 0 ? 1 : 0.2) : 0;
  const cast = [...s.actors(env), { y: edda.y, draw: (c, tt) => drawEdda(c, edda.x, edda.y, sc, edda.face, edda.phase, talk, tt) }];
  cast.sort((a, b) => a.y - b.y).forEach((a) => a.draw(ctx, t));
  s.paintFront(ctx, t);
  // one strong warm pool: Edda's lantern, with a beam ahead and a pool on the floor, over a legible ambient floor
  const [lx, ly] = lanternAt(edda.x, edda.y, sc, edda.face), fl = 1 + Math.sin(t * 13) * 0.025 + Math.sin(t * 5.1) * 0.03;
  light(ctx, lx, ly, 540 * fl, C.lamp, 0.46);
  light(ctx, lx, edda.y - 6, 360 * fl, C.lamp, 0.34, 0.26);
  beam(ctx, lx, ly, edda.face > 0 ? 0.2 : Math.PI - 0.2, 620, 150, 0.2);
  dust(ctx, lx + edda.face * 120, ly + 40, t);
  finish(ctx, lx, ly, t);
  if (fade > 0) { ctx.fillStyle = `rgba(3,6,16,${fade})`; ctx.fillRect(0, 0, 1280, 800); }
}
