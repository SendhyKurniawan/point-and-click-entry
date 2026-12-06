// Mrs Hester Vane, the housekeeper: a translucent pale-teal figure with a cap, an apron and a candle. Feet at (x, y).
import { C, hexA } from './palette.js';
import { glow, light, vGrad } from './paintKit.js';

let layer = null;

function body(g, talk, t) {
  const sway = Math.sin(t * 1.3) * 5;
  g.lineJoin = 'round'; g.lineCap = 'round';
  const fillGrad = g.createLinearGradient(0, -300, 0, 0);
  fillGrad.addColorStop(0, '#e2fffa'); fillGrad.addColorStop(0.55, '#8fe6d6'); fillGrad.addColorStop(1, 'rgba(70,170,170,0.15)');
  // long dress with a wavering hem that dissolves into mist
  g.beginPath(); g.moveTo(-26, -214); g.quadraticCurveTo(0, -226, 26, -214);
  g.quadraticCurveTo(44, -120, 70 + sway, -14);
  for (let i = 0; i <= 6; i++) g.lineTo(70 - i * 23 + sway * (1 - i / 6) , -14 + (i % 2 ? 12 : -4) + Math.sin(t * 2 + i) * 4);
  g.quadraticCurveTo(-44, -120, -26, -214); g.closePath();
  g.fillStyle = fillGrad; g.fill(); g.lineWidth = 3.5; g.strokeStyle = 'rgba(20,80,86,0.9)'; g.stroke();
  // apron and sleeves
  g.beginPath(); g.moveTo(-16, -196); g.lineTo(16, -196); g.lineTo(30, -26); g.lineTo(-30, -26); g.closePath(); g.fillStyle = 'rgba(240,255,252,0.55)'; g.fill(); g.lineWidth = 2.5; g.stroke();
  g.strokeStyle = 'rgba(20,80,86,0.9)'; g.lineWidth = 15; g.beginPath(); g.moveTo(22, -206); g.lineTo(46, -150); g.lineTo(34, -118); g.stroke();
  g.strokeStyle = '#b9f3ea'; g.lineWidth = 9; g.beginPath(); g.moveTo(22, -206); g.lineTo(46, -150); g.lineTo(34, -118); g.stroke();
  // head: pale face under a white cap, a grey bun
  g.beginPath(); g.arc(0, -236, 21, 0, 7); g.fillStyle = '#eafffb'; g.fill(); g.lineWidth = 3.5; g.strokeStyle = 'rgba(20,80,86,0.9)'; g.stroke();
  g.beginPath(); g.arc(0, -262, 11, 0, 7); g.fillStyle = '#9fc9c8'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-22, -240); g.quadraticCurveTo(0, -278, 22, -240); g.quadraticCurveTo(0, -248, -22, -240); g.fillStyle = '#ffffff'; g.fill(); g.stroke();
  g.strokeStyle = '#164a52'; g.lineWidth = 2.8; g.beginPath(); g.arc(-7, -236, 4, 0.3, 2.8); g.arc(9, -236, 4, 0.3, 2.8); g.stroke(); // gentle, downcast eyes
  g.fillStyle = '#2b6a6a'; g.beginPath(); g.ellipse(1, -222, 3.6, 1.3 + talk * 3.2, 0, 0, 7); g.fill();
  // candle in a brass dish
  g.beginPath(); g.ellipse(34, -112, 15, 5, 0, 0, 7); g.fillStyle = '#c9a85a'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#4a3a1a'; g.stroke();
  g.fillStyle = '#f4ecd0'; g.fillRect(30, -140, 8, 28); g.strokeRect(30, -140, 8, 28);
  glow(g, 34, -150, 36, '#ffe9a8', 0.9);
  g.beginPath(); g.ellipse(34, -150, 4, 8 + Math.sin(t * 11) * 1.4, 0, 0, 7); g.fillStyle = '#fff6d6'; g.fill();
}

/** Draws Hester. `alpha` below 1 makes her thin and see-through (flicker); the glow and mist sit behind her. */
export function drawHester(ctx, x, y, s, face = 1, talk = 0, t = 0, alpha = 1) {
  if (!layer) { layer = document.createElement('canvas'); layer.width = 280; layer.height = 340; }
  const g = layer.getContext('2d');
  g.clearRect(0, 0, 280, 340); g.save(); g.translate(140, 310); body(g, talk, t); g.restore();
  ctx.save();
  ctx.translate(x, y); ctx.scale(s * face, s);
  light(ctx, 0, -130, 190, C.teal, 0.3 * alpha, 1.3);
  ctx.globalAlpha = 0.84 * alpha;
  ctx.drawImage(layer, -140, -310);
  ctx.globalAlpha = 0.25 * alpha;
  ctx.drawImage(layer, -140 + Math.sin(t * 1.7) * 4, -314); // a faint echo, so she shimmers
  ctx.restore();
}

export const candleAt = (x, y, s, face) => [x + face * 34 * s, y - 150 * s];

export function hesterPortrait(ctx, x, y, w, t = 0, talk = 0) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, w, 14); ctx.clip();
  vGrad(ctx, y, w, [[0, '#1f4a5a'], [1, '#0c1a2a']], x, w);
  glow(ctx, x + w * 0.5, y + w * 0.4, w * 0.8, C.teal, 0.4);
  const s = w / 150;
  drawHester(ctx, x + w * 0.5, y + w * 0.52 + 236 * s, s, 1, talk, t, 1);
  ctx.restore();
}
