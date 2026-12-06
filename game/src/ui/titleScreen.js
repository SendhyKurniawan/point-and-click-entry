// Title screen: the game's name over the live foyer, with Continue (when a save exists) and New Game buttons.
import { C } from '../art/palette.js';
import { glow } from '../art/paintKit.js';

export const BUTTONS = (hasSave) => (hasSave
  ? [{ id: 'continue', text: 'Continue', rect: [440, 520, 400, 70] }, { id: 'new', text: 'New Game', rect: [440, 610, 400, 70] }]
  : [{ id: 'new', text: 'Begin', rect: [440, 560, 400, 76] }]);

export function titleClick(x, y, hasSave) {
  const hit = BUTTONS(hasSave).find((b) => x >= b.rect[0] && x <= b.rect[0] + b.rect[2] && y >= b.rect[1] && y <= b.rect[1] + b.rect[3]);
  return hit ? hit.id : null;
}

export function drawTitle(ctx, t, mouse, hasSave) {
  ctx.fillStyle = 'rgba(3,6,16,0.62)'; ctx.fillRect(0, 0, 1280, 800);
  glow(ctx, 640, 250, 440, C.teal, 0.14, 0.5);
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = 'italic 34px Georgia, serif'; ctx.fillStyle = C.mist; ctx.fillText('an investigation in a house that listens', 640, 150);
  ctx.font = 'bold 96px Georgia, serif'; ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.strokeText('The Hush', 640, 262); ctx.fillStyle = C.cream; ctx.fillText('The Hush', 640, 262);
  ctx.font = 'bold 66px Georgia, serif'; ctx.strokeText('at Marrowgate', 640, 340); ctx.fillStyle = C.lamp; ctx.fillText('at Marrowgate', 640, 340);
  BUTTONS(hasSave).forEach((b) => {
    const [x, y, w, h] = b.rect, hot = mouse.x >= x && mouse.x <= x + w && mouse.y >= y && mouse.y <= y + h;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fillStyle = hot ? 'rgba(255,179,71,0.92)' : 'rgba(6,10,24,0.9)'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = C.brass; ctx.stroke();
    ctx.font = 'bold 36px Georgia, serif'; ctx.fillStyle = hot ? C.ink : C.cream; ctx.textBaseline = 'middle'; ctx.fillText(b.text, x + w / 2, y + h / 2 + 2);
  });
  ctx.textBaseline = 'alphabetic'; ctx.font = '22px Georgia'; ctx.fillStyle = 'rgba(248,233,196,0.7)';
  ctx.fillText('Click or press Enter. Mouse to play: walk, look, use, talk. M mutes the sound.', 640, 760);
}
