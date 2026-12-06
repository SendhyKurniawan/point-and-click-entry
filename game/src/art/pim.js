// Pim the lamplighter: tall bent cone hat, teal coat, long brass pole with a pilot flame. Feet at (x, y).
import { C } from './palette.js';
import { chunk, glow, vGrad } from './paintKit.js';

export function drawPim(ctx, x, y, s, face = 1, phase = 0, talk = 0, pole = true, t = 0) {
  const swing = Math.sin(phase) * 11, bob = Math.abs(Math.sin(phase)) * -4;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(s * face, s);
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath(); ctx.ellipse(0, 3 - bob, 40, 9, 0, 0, 7); ctx.fill();
  // legs and boots
  ctx.lineCap = 'round';
  for (const k of [-1, 1]) {
    ctx.strokeStyle = C.ink; ctx.lineWidth = 15;
    ctx.beginPath(); ctx.moveTo(k * 9, -38); ctx.lineTo(k * 9 + swing * k, -4); ctx.stroke();
    ctx.strokeStyle = '#27324f'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(k * 9, -38); ctx.lineTo(k * 9 + swing * k, -4); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(k * 9 + swing * k + 4, -3, 13, 7, 0, 0, 7); chunk(ctx, C.deepWood, 3.5);
  }
  if (pole) { // pole behind the body
    ctx.strokeStyle = C.ink; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(25, 2); ctx.lineTo(42, -262); ctx.stroke();
    ctx.strokeStyle = C.brass; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(25, 2); ctx.lineTo(42, -262); ctx.stroke();
    glow(ctx, 44, -270, 80 + Math.sin(t * 9) * 5, C.lamp, 0.85);
    ctx.beginPath(); ctx.moveTo(44, -258); ctx.quadraticCurveTo(58, -274, 44, -296); ctx.quadraticCurveTo(32, -274, 44, -258);
    chunk(ctx, C.ember, 3);
    ctx.beginPath(); ctx.ellipse(44, -272, 5, 9, 0, 0, 7); ctx.fillStyle = '#ffe9a8'; ctx.fill();
  }
  // coat
  ctx.beginPath();
  ctx.moveTo(-25, -110); ctx.quadraticCurveTo(0, -122, 25, -110);
  ctx.quadraticCurveTo(38, -70, 44, -26); ctx.quadraticCurveTo(0, -16, -44, -26); ctx.quadraticCurveTo(-38, -70, -25, -110);
  const g = ctx.createLinearGradient(-40, 0, 44, 0);
  g.addColorStop(0, '#1d5a68'); g.addColorStop(1, '#4cb6c4');
  chunk(ctx, g, 4.5);
  ctx.strokeStyle = 'rgba(255,190,100,0.85)'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(25, -108); ctx.quadraticCurveTo(38, -70, 44, -28); ctx.stroke();
  ctx.fillStyle = C.brass; ctx.fillRect(-36, -64, 74, 6);
  ctx.beginPath(); ctx.roundRect(-6, -67, 13, 12, 3); chunk(ctx, C.lamp, 2.5);
  // front arm holding the pole
  ctx.strokeStyle = C.ink; ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(18, -102); ctx.lineTo(30, -74); ctx.stroke();
  ctx.strokeStyle = '#3aa2b2'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(18, -102); ctx.lineTo(30, -74); ctx.stroke();
  ctx.beginPath(); ctx.arc(31, -72, 7, 0, 7); chunk(ctx, C.skin, 3);
  // head
  ctx.beginPath(); ctx.arc(0, -128, 20, 0, 7); chunk(ctx, C.skin, 4.5);
  ctx.fillStyle = C.ink;
  for (const ex of [6, 16]) { ctx.beginPath(); ctx.ellipse(ex, -130, 3.4, 4.8, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#fff'; ctx.fillRect(7, -134, 2, 2); ctx.fillRect(17, -134, 2, 2);
  ctx.fillStyle = 'rgba(240,120,110,0.5)'; ctx.beginPath(); ctx.ellipse(14, -120, 5, 3, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#7a3a2a'; ctx.beginPath(); ctx.ellipse(11, -116, 3.5, 1.5 + talk * 3.5, 0, 0, 7); ctx.fill();
  // hat: wide brim and a tall bent cone
  ctx.beginPath(); ctx.ellipse(0, -142, 34, 8, -0.05, 0, 7); chunk(ctx, '#1a2a63', 4);
  ctx.beginPath();
  ctx.moveTo(-22, -144); ctx.quadraticCurveTo(-4, -190, 6, -222); ctx.quadraticCurveTo(14, -246, 38, -238);
  ctx.quadraticCurveTo(18, -226, 22, -190); ctx.quadraticCurveTo(24, -166, 22, -144); ctx.quadraticCurveTo(0, -136, -22, -144);
  const hg = ctx.createLinearGradient(-22, 0, 24, 0);
  hg.addColorStop(0, '#3550bc'); hg.addColorStop(1, '#86a2ff');
  chunk(ctx, hg, 4.5);
  ctx.fillStyle = C.brass; ctx.beginPath(); ctx.moveTo(-21, -152); ctx.quadraticCurveTo(0, -144, 23, -152); ctx.lineTo(23, -160); ctx.quadraticCurveTo(0, -152, -21, -160); ctx.fill();
  ctx.fillStyle = C.lamp; ctx.font = 'bold 26px Georgia'; ctx.textAlign = 'center'; ctx.fillText('★', 4, -176);
  ctx.beginPath(); ctx.arc(38, -238, 5.5, 0, 7); chunk(ctx, C.brass, 3);
  ctx.restore();
}

export function pimPortrait(ctx, x, y, w, t = 0, talk = 0) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, w, 14); ctx.clip();
  vGrad(ctx, y, w, [[0, '#3b7a8a'], [1, '#14304a']], x, w);
  glow(ctx, x + w * 0.8, y + w * 0.3, w * 0.7, C.lamp, 0.5);
  const s = w / 160;
  drawPim(ctx, x + w * 0.46, y + 252 * s, s, 1, 0, talk, false, t);
  ctx.restore();
}
