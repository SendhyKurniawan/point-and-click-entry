// Chunky inventory icons. Every icon is drawn in a -50..50 box, scaled to the requested size.
import { C } from './palette.js';
import { chunk, glow } from './paintKit.js';

const ICONS = {
  lantern(ctx) {
    glow(ctx, 0, 4, 54, C.lamp, 0.8);
    ctx.beginPath(); ctx.arc(0, -34, 16, Math.PI, 0); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
    ctx.fillStyle = C.ink; ctx.fillRect(-24, -40, 48, 10);
    ctx.beginPath(); ctx.roundRect(-20, -32, 40, 62, 6); chunk(ctx, '#ffd88a', 5);
    ctx.fillStyle = C.ink; ctx.fillRect(-26, 28, 52, 12); ctx.fillRect(-2, -32, 4, 62);
    ctx.beginPath(); ctx.ellipse(0, 0, 8, 17, 0, 0, 7); ctx.fillStyle = '#fffbe0'; ctx.fill();
  },
  winkey(ctx) {
    ctx.beginPath(); ctx.roundRect(-44, -24, 38, 48, 8); chunk(ctx, C.brass, 6);
    ctx.beginPath(); ctx.roundRect(-36, -14, 22, 28, 4); ctx.fillStyle = '#1b2a3e'; ctx.fill();
    ctx.fillStyle = C.brass; ctx.fillRect(-8, -8, 46, 16); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.strokeRect(-8, -8, 46, 16);
    ctx.fillStyle = '#f0c25a'; ctx.fillRect(32, -18, 12, 36); ctx.strokeRect(32, -18, 12, 36);
  },
  studykey(ctx) {
    ctx.beginPath(); ctx.arc(-24, -14, 20, 0, 7); chunk(ctx, '#e8b84a', 6);
    ctx.beginPath(); ctx.arc(-24, -14, 8, 0, 7); ctx.fillStyle = '#1b2a3e'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-10, -2); ctx.lineTo(36, 34); ctx.lineTo(44, 24); ctx.lineTo(34, 14); ctx.lineTo(42, 6); ctx.lineTo(30, -6); ctx.lineTo(0, -16); ctx.closePath(); chunk(ctx, '#f0c25a', 5);
  },
  musicbox(ctx) {
    ctx.beginPath(); ctx.roundRect(-42, -10, 84, 46, 8); chunk(ctx, '#7a4a30', 6);
    ctx.beginPath(); ctx.moveTo(-42, -10); ctx.lineTo(-34, -32); ctx.lineTo(34, -32); ctx.lineTo(42, -10); ctx.closePath(); chunk(ctx, '#9a6a44', 5);
    ctx.fillStyle = C.brass; ctx.fillRect(-12, 6, 24, 8); ctx.beginPath(); ctx.arc(0, 22, 6, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fillRect(-36, -4, 70, 4);
  },
  placecard(ctx) {
    ctx.beginPath(); ctx.moveTo(-40, 26); ctx.lineTo(-30, -24); ctx.lineTo(38, -30); ctx.lineTo(42, 22); ctx.closePath(); chunk(ctx, C.paper, 5);
    ctx.fillStyle = '#3a2a22'; ctx.font = 'italic bold 20px Georgia'; ctx.textAlign = 'center'; ctx.fillText('Ambrose', 2, 2);
    ctx.strokeStyle = C.velvet; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-22, 12); ctx.quadraticCurveTo(0, 20, 26, 8); ctx.stroke();
  },
  teacup(ctx) {
    ctx.beginPath(); ctx.ellipse(0, 26, 46, 11, 0, 0, 7); chunk(ctx, '#e4e8ef', 5);
    ctx.beginPath(); ctx.arc(32, 0, 14, -1.5, 1.5); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-34, -18); ctx.lineTo(34, -18); ctx.quadraticCurveTo(30, 26, 0, 26); ctx.quadraticCurveTo(-30, 26, -34, -18); chunk(ctx, '#f0f2f6', 5);
    ctx.beginPath(); ctx.ellipse(0, -18, 34, 8, 0, 0, 7); chunk(ctx, '#6a4a2a', 4);
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-26, -8, 6, 22);
  },
  letter(ctx) {
    ctx.beginPath(); ctx.roundRect(-42, -28, 84, 56, 4); chunk(ctx, C.paper, 5);
    ctx.strokeStyle = '#7a6a4a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-42, -28); ctx.lineTo(0, 4); ctx.lineTo(42, -28); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 4, 9, 0, 7); chunk(ctx, '#8a2a3a', 3);
  },
  ledger(ctx) {
    ctx.beginPath(); ctx.roundRect(-34, -40, 68, 80, 5); chunk(ctx, '#3a4a6a', 6);
    ctx.fillStyle = C.brass; ctx.fillRect(-34, -40, 10, 80); ctx.fillRect(-18, -30, 44, 8);
    ctx.fillStyle = C.paper; ctx.fillRect(-14, -12, 40, 4); ctx.fillRect(-14, 0, 40, 4); ctx.fillRect(-14, 12, 28, 4);
  },
};

export function drawItem(ctx, id, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(size / 100, size / 100);
  (ICONS[id] || ICONS.studykey)(ctx);
  ctx.restore();
}
