// The in-canvas verb cursor: eye = look, hand = use, mouth = talk, door arrow = go, plain arrow = walk, item = use item on.
import { C } from '../art/palette.js';
import { chunk } from '../art/paintKit.js';
import { drawItem } from '../art/itemIcons.js';

export function drawCursor(ctx, mode, x, y, heldItem, t) {
  ctx.save();
  ctx.translate(x, y);
  const pulse = mode === 'walk' ? 0 : Math.sin(t * 6) * 1.5;
  if (mode === 'walk') {
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.lineTo(8, 23); ctx.lineTo(14, 36); ctx.lineTo(20, 33); ctx.lineTo(14, 21); ctx.lineTo(24, 21); ctx.closePath(); chunk(ctx, C.cream, 3.5);
  } else if (mode === 'look') {
    ctx.translate(0, 4);
    ctx.beginPath(); ctx.moveTo(-20, 0); ctx.quadraticCurveTo(0, -20 - pulse, 20, 0); ctx.quadraticCurveTo(0, 20 + pulse, -20, 0); chunk(ctx, C.cream, 4);
    ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); chunk(ctx, C.teal, 3); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, 7); ctx.fill();
  } else if (mode === 'use') {
    ctx.translate(-2, 0);
    ctx.beginPath(); ctx.roundRect(-13, -2, 28, 24, 8); chunk(ctx, C.cream, 4);
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(-13 + i * 7.5, -20 - pulse - (i % 2) * 3, 7, 24, 3.5); chunk(ctx, C.cream, 3.5); }
    ctx.beginPath(); ctx.roundRect(-24, 4, 14, 8, 4); chunk(ctx, C.cream, 3);
  } else if (mode === 'talk') {
    ctx.translate(0, 2);
    ctx.beginPath(); ctx.roundRect(-4, -14, 34, 24, 10); chunk(ctx, C.cream, 4);
    ctx.beginPath(); ctx.moveTo(2, 8); ctx.lineTo(-6, 22); ctx.lineTo(14, 10); ctx.closePath(); chunk(ctx, C.cream, 3);
    ctx.fillStyle = C.ink; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(6 + i * 9, -2, 2.6 + (i === 1 ? pulse * 0.3 : 0), 0, 7); ctx.fill(); }
  } else if (mode === 'go') {
    ctx.beginPath(); ctx.moveTo(-18, -8); ctx.lineTo(4, -8); ctx.lineTo(4, -20); ctx.lineTo(26, 0); ctx.lineTo(4, 20); ctx.lineTo(4, 8); ctx.lineTo(-18, 8); ctx.closePath(); chunk(ctx, C.lamp, 4);
  }
  if (heldItem) { ctx.translate(40, 44); ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fillStyle = 'rgba(8,16,30,0.82)'; ctx.fill(); ctx.strokeStyle = C.lamp; ctx.lineWidth = 3; ctx.stroke(); drawItem(ctx, heldItem, 0, 0, 52); }
  ctx.restore();
}
