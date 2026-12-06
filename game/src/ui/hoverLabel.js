// Hotspot labels: a glowing outline plus name tag in hint mode, and the verb label that follows the cursor.
import { C } from '../art/palette.js';
import { pill } from '../art/paintKit.js';

export function drawHotspotHint(ctx, h, t, strong, tag) {
  const [x, y, w, hh] = h.rect, pulse = 0.55 + Math.sin(t * 4 + x) * 0.2;
  ctx.save();
  ctx.shadowColor = C.lamp; ctx.shadowBlur = strong ? 28 : 16;
  ctx.lineWidth = strong ? 5 : 3.5; ctx.strokeStyle = `rgba(255,200,110,${strong ? 1 : pulse + 0.2})`;
  ctx.setLineDash(strong ? [] : [14, 9]);
  ctx.beginPath(); ctx.roundRect(x, y, w, hh, 16); ctx.stroke();
  ctx.restore();
  if (tag && !strong) pill(ctx, h.name, x + w / 2, Math.max(y - 8, 256), 26);
}

export function drawVerbLabel(ctx, text, x, y, held) {
  ctx.font = 'bold 28px Georgia, serif';
  const w = ctx.measureText(text).width + 30;
  let left = x + 30 + (held ? 54 : 0);
  if (left + w > 1268) left = x - 24 - w; // near the right edge: sit left of the cursor instead
  const px = Math.max(w / 2 + 10, left + w / 2);
  pill(ctx, text, px, y > 560 ? y - 26 : y + 86, 28, C.cream, 'rgba(8,16,30,0.92)', C.lamp);
}
