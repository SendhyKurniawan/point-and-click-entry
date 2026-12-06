// Boot: wires the canvas, input, loop, title screen, saving and the optional ?shot= staging together.
import { state, flag, setFlag, resetState, onChange, fx } from './story/flags.js';
import { startLoop } from './engine/loop.js';
import { bindInput, mouse, keys } from './engine/input.js';
import { setNavigator } from './engine/nav.js';
import { drawCursor } from './engine/cursor.js';
import { enterScene, updateStage, drawStage, edda } from './engine/stage.js';
import { onClick, onKey, onArrive, hoverInfo, visibleHotspots, isBusy } from './engine/interact.js';
import { say, updateDialogue, drawDialogue, dialogueActive, speaker, optionCount } from './ui/dialogue.js';
import { drawInventory } from './ui/inventory.js';
import { drawHotspotHint, drawVerbLabel } from './ui/hoverLabel.js';
import { drawTitle, titleClick } from './ui/titleScreen.js';
import { drawEndCard } from './ui/endCard.js';
import { OPENING } from './story/script.js';
import { saveGame, loadGame, hasSave, clearSave } from './save/saveGame.js';
import { wake, toggleMute } from './audio/synth.js';
import { tickMusic } from './audio/music.js';
import { applyShot } from './staging/screenshotStates.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
let mode = 'title';
let frozen = null;

setNavigator((id, from) => enterScene(id, from));
onChange(() => { if (mode === 'play') saveGame(); });

async function newGame() {
  clearSave(); resetState(); enterScene('foyer', 'start'); mode = 'play';
  for (const [who, text] of OPENING) await say(who, text);
}

function continueGame() {
  if (!loadGame()) return newGame();
  enterScene(state.scene, 'hatch'); mode = 'play';
}

bindInput(canvas, {
  click(x, y, button, dbl) {
    wake();
    if (mode === 'title') { const pick = titleClick(x, y, hasSave()); if (pick === 'new') newGame(); else if (pick === 'continue') continueGame(); return; }
    if (fx.card) { fx.card = false; return; }
    onClick(x, y, button, dbl);
  },
  key(k) {
    wake();
    if (k.toLowerCase() === 'm') { toggleMute(); return; }
    if (mode === 'title') { if (k === 'Enter') (hasSave() ? continueGame : newGame)(); return; }
    if (fx.card) { fx.card = false; return; }
    onKey(k);
  },
});

function update(dt) {
  updateDialogue(dt);
  fx.flicker = Math.max(0, fx.flicker - dt * 0.9);
  const arrived = updateStage(dt);
  if (mode === 'play') { if (arrived) onArrive(); tickMusic(); }
}

function draw(t) {
  const env = { speaker: speaker() };
  drawStage(ctx, t, env);
  if (mode === 'title') { drawTitle(ctx, t, mouse, hasSave()); drawCursor(ctx, 'walk', mouse.x, mouse.y, null, t); return; }
  const hint = keys.has('tab') || frozenHint;
  const info = hoverInfo(mouse.x, mouse.y);
  const hs = visibleHotspots();
  hs.forEach((h) => {
    const over = info.h === h;
    if (hint || over) drawHotspotHint(ctx, h, t, over, hint);
  });
  drawInventory(ctx, t, mouse);
  drawDialogue(ctx, t, mouse);
  if (fx.card) drawEndCard(ctx);
  if (mouse.seen && !fx.card) {
    if (info.label && !(dialogueActive() && mouse.y < 220)) drawVerbLabel(ctx, info.label, mouse.x, mouse.y, !!state.held && info.mode !== 'walk');
    drawCursor(ctx, info.mode, mouse.x, mouse.y, info.mode === 'walk' ? null : state.held, t);
  }
}

let frozenHint = false;
const shotName = params.get('shot');
const shotTime = shotName ? applyShot(shotName) : null;
if (shotTime !== null) { mode = 'play'; frozen = shotTime; frozenHint = true; }
else enterScene('foyer', 'start');

startLoop(update, (t) => { draw(t); window.__ready = true; }, frozen);

// Test hooks for the scripted playthrough: read-only views of the world.
window.__game = {
  state, fx, mode: () => mode, busy: isBusy, edda, dialogue: dialogueActive, choices: optionCount,
  hotspots: () => visibleHotspots().map((h) => ({ id: h.id, x: h.rect[0] + h.rect[2] / 2, y: h.rect[1] + h.rect[3] / 2, stand: h.stand })),
  flag, setFlag,
};
