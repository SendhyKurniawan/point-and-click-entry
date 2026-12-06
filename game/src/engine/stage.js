// The stage: the current scene's cached painting, live layers, characters sorted by depth, grain and a quick scene fade.
import { state, touch } from '../story/flags.js';
import { SCENES } from '../scenes/registry.js';
import { makeWalker, snapTo, depthScale, stepWalker } from './walker.js';
import { drawPim } from '../art/pim.js';
import { finish } from '../art/paintKit.js';
import { setMusicScene } from '../audio/music.js';

export const pim = makeWalker(430, 650);
const cache = {};
let fade = 0;

export const scene = () => SCENES[state.scene];

export function enterScene(id, from) {
  state.scene = id;
  const s = scene(), spawn = s.spawns[from] || Object.values(s.spawns)[0];
  snapTo(pim, spawn[0], spawn[1]);
  pim.face = spawn[0] < 640 ? 1 : -1;
  fade = 1;
  setMusicScene(id);
  touch();
}

export function updateStage(dt) {
  fade = Math.max(0, fade - dt * 7);
  return stepWalker(pim, dt);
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
  const s = scene();
  ctx.drawImage(backdrop(s), 0, 0);
  s.paintLive(ctx, t);
  const cast = [...s.actors(env), { y: pim.y, draw: (c, tt) => drawPim(c, pim.x, pim.y, depthScale(s.bounds, pim.y), pim.face, pim.phase, env.speaker === 'pim' ? (Math.sin(tt * 22) > 0 ? 1 : 0.2) : 0, true, tt) }];
  cast.sort((a, b) => a.y - b.y).forEach((a) => a.draw(ctx, t));
  s.paintFront(ctx, t);
  finish(ctx, s.focus[0], s.focus[1], t);
  if (fade > 0) { ctx.fillStyle = `rgba(4,8,18,${fade})`; ctx.fillRect(0, 0, 1280, 800); }
}
