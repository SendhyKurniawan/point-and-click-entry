// Chunky inventory icons. Every icon is drawn in a -50..50 box, scaled to the requested size.
import { C } from './palette.js';
import { chunk, glow } from './paintKit.js';

const ICONS = {
  pole(ctx) {
    ctx.strokeStyle = C.ink; ctx.lineWidth = 15; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-40, 42); ctx.lineTo(28, -26); ctx.stroke();
    ctx.strokeStyle = C.brass; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(-40, 42); ctx.lineTo(28, -26); ctx.stroke();
    glow(ctx, 34, -34, 40, C.lamp, 0.9);
    ctx.beginPath(); ctx.moveTo(30, -24); ctx.quadraticCurveTo(52, -26, 40, -50); ctx.quadraticCurveTo(24, -36, 30, -24); chunk(ctx, C.ember, 3.5);
  },
  sprat(ctx) {
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-44, -20); ctx.lineTo(-38, 0); ctx.lineTo(-44, 20); ctx.closePath(); chunk(ctx, '#8fa8b8', 4);
    ctx.beginPath(); ctx.ellipse(8, 0, 36, 20, 0, 0, 7); chunk(ctx, '#d6e6ee', 5);
    ctx.beginPath(); ctx.ellipse(8, -9, 33, 9, 0, Math.PI, 0); ctx.fillStyle = '#4a7a9a'; ctx.fill();
    ctx.beginPath(); ctx.arc(26, -4, 5, 0, 7); ctx.fillStyle = C.ink; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(25, -7, 3, 3);
  },
  spectacles(ctx) {
    ctx.strokeStyle = C.ink; ctx.lineWidth = 15;
    ctx.beginPath(); ctx.moveTo(-8, -2); ctx.lineTo(8, -2); ctx.stroke();
    ctx.strokeStyle = C.brass; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-8, -2); ctx.lineTo(8, -2); ctx.stroke();
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 27, 4, 20, 0, 7); chunk(ctx, 'rgba(190,230,245,0.9)', 7); ctx.strokeStyle = C.brass; ctx.lineWidth = 3.5; ctx.stroke(); }
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(-31, 0, 11, 3.6, 4.6); ctx.stroke();
  },
  key(ctx) {
    ctx.beginPath(); ctx.arc(-22, -14, 20, 0, 7); chunk(ctx, C.brass, 6);
    ctx.beginPath(); ctx.arc(-22, -14, 8, 0, 7); ctx.fillStyle = '#1b2a3e'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-10, -2); ctx.lineTo(36, 34); ctx.lineTo(44, 24); ctx.lineTo(34, 14); ctx.lineTo(42, 6); ctx.lineTo(30, -6); ctx.lineTo(0, -16); ctx.closePath(); chunk(ctx, '#f0c25a', 5);
  },
  oilcan(ctx) {
    ctx.beginPath(); ctx.moveTo(18, -6); ctx.lineTo(46, -36); ctx.lineTo(52, -30); ctx.lineTo(26, 6); ctx.closePath(); chunk(ctx, '#c9cfd3', 4);
    ctx.beginPath(); ctx.arc(-6, -30, 16, Math.PI, 0); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-34, -22, 62, 60, 10); chunk(ctx, C.rust, 5);
    ctx.fillStyle = C.cream; ctx.fillRect(-24, -4, 42, 22);
    ctx.fillStyle = C.rust; ctx.beginPath(); ctx.arc(-3, 7, 7, 0, 7); ctx.fill();
  },
  scarf(ctx) {
    ctx.beginPath(); ctx.moveTo(-44, -10); ctx.quadraticCurveTo(-20, -34, 0, -10); ctx.quadraticCurveTo(22, 14, 44, -10); ctx.lineTo(44, 16); ctx.quadraticCurveTo(22, 40, 0, 16); ctx.quadraticCurveTo(-20, -8, -44, 16); ctx.closePath(); chunk(ctx, C.teal, 5);
    ctx.save(); ctx.clip(); ctx.fillStyle = C.cream;
    for (let i = -36; i < 44; i += 22) ctx.fillRect(i, -40, 8, 90);
    ctx.restore();
  },
};

export function drawItem(ctx, id, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(size / 100, size / 100);
  (ICONS[id] || ICONS.key)(ctx);
  ctx.restore();
}
