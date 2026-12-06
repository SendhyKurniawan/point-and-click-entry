// Inspector Edda Crane: tall, long storm coat, wide-brim hat, a lantern on a raised arm. Feet at (x, y).
import { C } from './palette.js';
import { chunk, glow, vGrad } from './paintKit.js';

/** Where the lantern flame is, for a figure drawn at (x, y) with scale s and facing `face`. */
export const lanternAt = (x, y, s, face) => [x + face * 56 * s, y - 238 * s];

export function drawEdda(ctx, x, y, s, face = 1, phase = 0, talk = 0, t = 0) {
  const swing = Math.sin(phase) * 12, bob = Math.abs(Math.sin(phase)) * -4, flick = Math.sin(t * 13) * 0.04 + Math.sin(t * 5.3) * 0.03;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(s * face, s);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath(); ctx.ellipse(0, 3 - bob, 46, 9, 0, 0, 7); ctx.fill();
  ctx.lineCap = 'round';
  for (const k of [-1, 1]) { // legs and boots
    ctx.strokeStyle = C.ink; ctx.lineWidth = 16;
    ctx.beginPath(); ctx.moveTo(k * 10, -70); ctx.lineTo(k * 10 + swing * k, -6); ctx.stroke();
    ctx.strokeStyle = '#2a3552'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(k * 10, -70); ctx.lineTo(k * 10 + swing * k, -6); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(k * 10 + swing * k + 5, -5, 15, 7, 0, 0, 7); chunk(ctx, '#47342c', 3.5);
  }
  // long coat, flared at the hem, with a warm rim on the lantern side
  ctx.beginPath();
  ctx.moveTo(-22, -226); ctx.quadraticCurveTo(0, -238, 24, -226);
  ctx.quadraticCurveTo(32, -140, 46 + swing * 0.4, -36); ctx.quadraticCurveTo(0, -24, -46 - swing * 0.4, -36); ctx.quadraticCurveTo(-30, -140, -22, -226);
  const g = ctx.createLinearGradient(-44, 0, 50, 0);
  g.addColorStop(0, '#34466a'); g.addColorStop(0.6, '#5a7399'); g.addColorStop(1, '#8aa4c6');
  chunk(ctx, g, 4.5);
  ctx.strokeStyle = 'rgba(255,196,110,0.9)'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(24, -224); ctx.quadraticCurveTo(32, -140, 44, -40); ctx.stroke();
  ctx.strokeStyle = 'rgba(8,12,24,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-2, -220); ctx.lineTo(2, -44); ctx.stroke();
  ctx.fillStyle = C.brass; for (const by of [-190, -150, -110]) { ctx.beginPath(); ctx.arc(8, by, 4.5, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#2a3552'; ctx.fillRect(-35, -128, 74, 7); // belt
  ctx.beginPath(); ctx.moveTo(-24, -226); ctx.quadraticCurveTo(0, -204, 26, -226); ctx.lineTo(30, -206); ctx.quadraticCurveTo(0, -190, -28, -206); ctx.closePath(); chunk(ctx, '#d8d0bc', 3.5); // muffler
  // back arm hangs; front arm raised with the lantern
  ctx.strokeStyle = C.ink; ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(-18, -214); ctx.lineTo(-30, -150); ctx.stroke();
  ctx.strokeStyle = '#46597f'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-18, -214); ctx.lineTo(-30, -150); ctx.stroke();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(14, -216); ctx.lineTo(42, -234); ctx.lineTo(56, -272); ctx.stroke();
  ctx.strokeStyle = '#7790b4'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(14, -216); ctx.lineTo(42, -234); ctx.lineTo(56, -272); ctx.stroke();
  ctx.beginPath(); ctx.arc(56, -274, 7.5, 0, 7); chunk(ctx, C.skin, 3);
  // the lantern: hangs from the raised hand
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(56, -270); ctx.lineTo(56, -262); ctx.stroke();
  glow(ctx, 56, -240, 70 * (1 + flick), C.lamp, 0.95);
  ctx.beginPath(); ctx.roundRect(42, -266, 28, 46, 5); chunk(ctx, '#ffd88a', 3.5);
  ctx.fillStyle = C.ink; ctx.fillRect(38, -270, 36, 7); ctx.fillRect(38, -224, 36, 6); ctx.fillRect(55, -266, 3, 46);
  ctx.beginPath(); ctx.ellipse(56, -244, 6, 12 * (1 + flick), 0, 0, 7); ctx.fillStyle = '#fff6d0'; ctx.fill();
  // head, hair and face
  ctx.beginPath(); ctx.arc(0, -250, 20, 0, 7); chunk(ctx, C.skin, 4.5);
  ctx.beginPath(); ctx.arc(-4, -254, 21, 2.2, 4.8); ctx.lineWidth = 9; ctx.strokeStyle = '#2a1c28'; ctx.stroke();
  ctx.fillStyle = C.ink;
  for (const ex of [5, 15]) { ctx.beginPath(); ctx.ellipse(ex, -252, 2.8, 4.2, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(2, -259); ctx.lineTo(9, -260); ctx.moveTo(12, -260); ctx.lineTo(19, -258); ctx.stroke();
  ctx.fillStyle = '#7a3a34'; ctx.beginPath(); ctx.ellipse(11, -240, 3.6, 1.4 + talk * 3.4, 0, 0, 7); ctx.fill();
  // wide-brim hat with a pale band
  ctx.beginPath(); ctx.ellipse(2, -266, 54, 11, -0.06, 0, 7); chunk(ctx, '#2c3858', 4.5);
  ctx.beginPath(); ctx.moveTo(-24, -268); ctx.quadraticCurveTo(-26, -304, 0, -306); ctx.quadraticCurveTo(28, -304, 26, -268); ctx.quadraticCurveTo(0, -260, -24, -268);
  chunk(ctx, '#3a4a72', 4.5);
  ctx.fillStyle = '#cdb985'; ctx.beginPath(); ctx.moveTo(-24, -272); ctx.quadraticCurveTo(0, -264, 26, -272); ctx.lineTo(26, -281); ctx.quadraticCurveTo(0, -273, -24, -281); ctx.fill();
  ctx.strokeStyle = 'rgba(255,196,110,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(30, -266); ctx.quadraticCurveTo(54, -264, 56, -268); ctx.stroke();
  ctx.restore();
}

export function eddaPortrait(ctx, x, y, w, t = 0, talk = 0) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, w, 14); ctx.clip();
  vGrad(ctx, y, w, [[0, '#2c4468'], [1, '#101a30']], x, w);
  glow(ctx, x + w * 0.85, y + w * 0.45, w * 0.8, C.lamp, 0.6);
  const s = w / 150;
  drawEdda(ctx, x + w * 0.4, y + w * 0.5 + 250 * s, s, 1, 0, talk, t);
  ctx.restore();
}
