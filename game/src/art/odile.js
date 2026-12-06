// Harbourmistress Odile: a broad rust coat, captain's cap, a pipe, and one gull who lives on her hat.
import { C } from './palette.js';
import { chunk, glow, vGrad } from './paintKit.js';

export function drawOdile(ctx, x, y, s, face = -1, talk = 0, scarf = true, t = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * face, s);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath(); ctx.ellipse(0, 3, 66, 11, 0, 0, 7); ctx.fill();
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 24, -6, 22, 9, 0, 0, 7); chunk(ctx, C.deepWood, 4); }
  // coat: a bell of rust cloth
  ctx.beginPath();
  ctx.moveTo(-36, -146); ctx.quadraticCurveTo(0, -160, 36, -146);
  ctx.quadraticCurveTo(52, -80, 66, -14); ctx.quadraticCurveTo(0, 0, -66, -14); ctx.quadraticCurveTo(-52, -80, -36, -146);
  const g = ctx.createLinearGradient(-66, 0, 66, 0);
  g.addColorStop(0, '#6d2a1c'); g.addColorStop(0.7, '#b9532e'); g.addColorStop(1, '#df7a44');
  chunk(ctx, g, 5);
  ctx.strokeStyle = 'rgba(255,200,120,0.85)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(36, -146); ctx.quadraticCurveTo(52, -80, 66, -16); ctx.stroke();
  ctx.fillStyle = C.deepWood; ctx.fillRect(-52, -78, 108, 9);
  for (const by of [-124, -104, -34]) { ctx.beginPath(); ctx.arc(14, by, 5.5, 0, 7); chunk(ctx, C.brass, 2.5); }
  // folded arms
  ctx.beginPath(); ctx.ellipse(2, -92, 44, 17, 0.05, 0, 7); chunk(ctx, '#9a4026', 4.5);
  ctx.beginPath(); ctx.arc(34, -94, 8, 0, 7); chunk(ctx, '#eac3a0', 3);
  // scarf
  if (scarf) {
    ctx.beginPath(); ctx.roundRect(-30, -150, 60, 17, 8); chunk(ctx, C.teal, 4);
    ctx.fillStyle = C.cream;
    for (let i = -22; i < 26; i += 16) ctx.fillRect(i, -149, 6, 15);
  }
  // head
  ctx.beginPath(); ctx.ellipse(-24, -172, 8, 12, 0.3, 0, 7); ctx.fillStyle = '#d9dde0'; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -176, 24, 0, 7); chunk(ctx, '#eac3a0', 5);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  for (const ex of [8, 20]) { ctx.beginPath(); ctx.moveTo(ex - 4, -180); ctx.lineTo(ex + 3, -181); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(21, -172, 4, 6, 0, 0, 7); ctx.fillStyle = '#d99a7c'; ctx.fill();
  ctx.fillStyle = '#6a2a22'; ctx.beginPath(); ctx.ellipse(12, -161, 5.5, 1.8 + talk * 4, 0, 0, 7); ctx.fill();
  // pipe with an ember
  ctx.strokeStyle = C.deepWood; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(15, -160); ctx.lineTo(36, -152); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(32, -166, 14, 18, 4); chunk(ctx, C.wood, 3);
  glow(ctx, 39, -168, 26 + Math.sin(t * 5) * 3, C.ember, 0.9);
  // cap
  ctx.beginPath(); ctx.ellipse(0, -194, 33, 9, 0, 0, 7); chunk(ctx, C.ink, 4);
  ctx.beginPath(); ctx.roundRect(-26, -218, 52, 28, 10); chunk(ctx, C.indigo, 4.5);
  ctx.beginPath(); ctx.arc(2, -204, 7, 0, 7); chunk(ctx, C.brass, 2.5);
  // the gull
  ctx.save(); ctx.translate(-2, -228 + Math.sin(t * 2.2) * 1.5);
  ctx.beginPath(); ctx.ellipse(0, 0, 25, 14, 0, 0, 7); chunk(ctx, C.gull, 4);
  ctx.beginPath(); ctx.moveTo(-22, -4); ctx.lineTo(-40, -10); ctx.lineTo(-24, 6); ctx.closePath(); chunk(ctx, '#9db0b8', 3);
  ctx.beginPath(); ctx.ellipse(-4, 0, 14, 8, 0.2, 0, 7); ctx.fillStyle = '#9db0b8'; ctx.fill();
  ctx.beginPath(); ctx.arc(20, -12, 9, 0, 7); chunk(ctx, C.gull, 4);
  ctx.beginPath(); ctx.moveTo(27, -14); ctx.lineTo(41, -9); ctx.lineTo(27, -8); ctx.closePath(); chunk(ctx, C.lamp, 3);
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(22, -14, 2.4, 0, 7); ctx.fill();
  ctx.restore();
  ctx.restore();
}

export function odilePortrait(ctx, x, y, w, t = 0, talk = 0) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, w, 14); ctx.clip();
  vGrad(ctx, y, w, [[0, '#7a4a52'], [1, '#2a2040']], x, w);
  glow(ctx, x + w * 0.22, y + w * 0.34, w * 0.7, C.lamp, 0.45);
  const s = w / 160;
  drawOdile(ctx, x + w * 0.5, y + 262 * s, s * 1.0, 1, talk, true, t);
  ctx.restore();
}
