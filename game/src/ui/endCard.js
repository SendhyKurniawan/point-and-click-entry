// The closing card: what Odile remembers about how you played.
import { C } from '../art/palette.js';
import { memoryList } from '../story/script.js';

export function drawEndCard(ctx) {
  ctx.fillStyle = 'rgba(4,8,20,0.78)'; ctx.fillRect(0, 0, 1280, 800);
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 86px Georgia, serif'; ctx.fillStyle = C.lamp; ctx.fillText('The End', 640, 210);
  ctx.font = 'italic 34px Georgia, serif'; ctx.fillStyle = C.mist; ctx.fillText('Saltmere has a light again.', 640, 270);
  ctx.font = 'bold 30px Georgia, serif'; ctx.fillStyle = C.cream; ctx.fillText('What Odile remembers', 640, 360);
  ctx.font = '30px Georgia, serif';
  memoryList().forEach((m, i) => ctx.fillText(m, 640, 410 + i * 46));
  ctx.font = '26px Georgia, serif'; ctx.fillStyle = C.brass; ctx.fillText('Click to keep wandering. Play again with other choices to hear her say something new.', 640, 690);
}
