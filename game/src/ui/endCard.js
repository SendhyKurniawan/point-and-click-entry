// The closing card: what Hester remembers about how you played.
import { C } from '../art/palette.js';
import { memoryList } from '../story/script.js';

export function drawEndCard(ctx) {
  ctx.fillStyle = 'rgba(3,6,16,0.82)'; ctx.fillRect(0, 0, 1280, 800);
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 86px Georgia, serif'; ctx.fillStyle = C.lamp; ctx.fillText('The Hush Lifts', 640, 210);
  ctx.font = 'italic 34px Georgia, serif'; ctx.fillStyle = C.mist; ctx.fillText('Marrowgate is quiet at last, and the clock may run again.', 640, 270);
  ctx.font = 'bold 30px Georgia, serif'; ctx.fillStyle = C.ghost; ctx.fillText('What Hester remembers', 640, 360);
  ctx.font = '30px Georgia, serif'; ctx.fillStyle = C.cream;
  memoryList().forEach((m, i) => ctx.fillText(m, 640, 410 + i * 46));
  ctx.font = '26px Georgia, serif'; ctx.fillStyle = C.brass; ctx.fillText('Click to keep wandering. Play again with a different hand to hear her say something new.', 640, 690);
}
