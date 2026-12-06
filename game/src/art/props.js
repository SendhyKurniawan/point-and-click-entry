// Set dressing shared by several scenes: tower, planks, barrels, bucket, flag mast, lamp post.
import { C, hexA } from './palette.js';
import { chunk, glow, poly, seeded } from './paintKit.js';

/** Tapered striped tower. The lantern room is dark unless `lit` (a warm glow). */
export function lighthouse(ctx, x, base, h, wb, wt, lit = false) {
  const top = base - h;
  const stripes = ['#55687f', '#9e3f2a', '#55687f', '#9e3f2a', '#55687f'];
  stripes.forEach((col, i) => {
    const a = i / stripes.length, b = (i + 1) / stripes.length;
    const w0 = wb + (wt - wb) * a, w1 = wb + (wt - wb) * b;
    poly(ctx, [[x - w0 / 2, base - h * a], [x + w0 / 2, base - h * a], [x + w1 / 2, base - h * b], [x - w1 / 2, base - h * b]], col);
  });
  const g = ctx.createLinearGradient(x - wb / 2, 0, x + wb / 2, 0);
  g.addColorStop(0, 'rgba(6,12,28,0.55)'); g.addColorStop(0.6, 'rgba(6,12,28,0)'); g.addColorStop(1, 'rgba(255,170,90,0.28)');
  poly(ctx, [[x - wb / 2, base], [x + wb / 2, base], [x + wt / 2, top], [x - wt / 2, top]], g, C.ink, 5);
  ctx.fillStyle = C.ink; ctx.fillRect(x - wt / 2 - 22, top - 6, wt + 44, 12);
  ctx.fillStyle = C.brass; ctx.fillRect(x - wt / 2 - 18, top - 10, wt + 36, 6);
  ctx.beginPath(); ctx.roundRect(x - wt / 2 + 6, top - 52, wt - 12, 46, 6); chunk(ctx, lit ? '#ffe3a0' : '#101c30', 4);
  if (!lit) { ctx.fillStyle = 'rgba(120,170,200,0.35)'; ctx.fillRect(x - 14, top - 46, 7, 34); }
  poly(ctx, [[x - wt / 2 - 6, top - 52], [x + wt / 2 + 6, top - 52], [x, top - 84]], '#7a2f22', C.ink, 4.5);
  ctx.beginPath(); ctx.arc(x, top - 86, 5, 0, 7); chunk(ctx, C.brass, 2.5);
  if (lit) glow(ctx, x, top - 30, 220, C.lamp, 0.8);
}

export function planks(ctx, y0, y1, seed, base = '#4a3a3c', hi = '#7a5f58', rows = 9) {
  const r = seeded(seed);
  for (let i = 0; i < rows; i++) {
    const a = y0 + (y1 - y0) * Math.pow(i / rows, 1.35), b = y0 + (y1 - y0) * Math.pow((i + 1) / rows, 1.35);
    ctx.fillStyle = i % 2 ? base : hi; ctx.globalAlpha = 0.85; ctx.fillRect(0, a, 1280, b - a); ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(8,10,20,0.55)'; ctx.fillRect(0, b - 2, 1280, 3);
    for (let x = r() * 200 - 100; x < 1300; x += 170 + r() * 150) ctx.fillRect(x, a, 3, b - a);
  }
}

export function bucket(ctx, x, y, s = 1, lidShift = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, 4, 42, 9, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-34, -52); ctx.lineTo(34, -52); ctx.lineTo(28, 0); ctx.lineTo(-28, 0); ctx.closePath(); chunk(ctx, '#6c7f8e', 5);
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(-26, -48, 10, 44);
  ctx.beginPath(); ctx.ellipse(0, -52, 34, 9, 0, 0, 7); chunk(ctx, '#1d3040', 4);
  ctx.fillStyle = '#cfe3ee'; for (const [fx, fy, a] of [[-12, -54, 0.3], [6, -56, -0.4], [16, -52, 0.1]]) { ctx.beginPath(); ctx.ellipse(fx, fy, 11, 4, a, 0, 7); ctx.fill(); }
  ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -52, 30, Math.PI, 0); ctx.stroke();
  ctx.restore();
}

export function barrel(ctx, x, y, s = 1, col = C.wood) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, 4, 40, 9, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-30, -70); ctx.quadraticCurveTo(-42, -35, -30, 0); ctx.lineTo(30, 0); ctx.quadraticCurveTo(42, -35, 30, -70); ctx.closePath(); chunk(ctx, col, 5);
  ctx.fillStyle = C.ink; ctx.fillRect(-38, -56, 76, 6); ctx.fillRect(-38, -20, 76, 6);
  ctx.fillStyle = 'rgba(255,200,130,0.25)'; ctx.fillRect(14, -66, 8, 62);
  ctx.restore();
}

export function crate(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x - 4, y - 4, w + 8, 10);
  ctx.beginPath(); ctx.rect(x, y - h, w, h); chunk(ctx, '#7b5538', 5);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x + w, y); ctx.moveTo(x + w, y - h); ctx.lineTo(x, y); ctx.stroke();
  ctx.fillStyle = 'rgba(255,190,110,0.22)'; ctx.fillRect(x + w - 10, y - h + 4, 8, h - 8);
}

/** Tall mast with pennants whose code Odile cannot read. */
export function flagMast(ctx, x, base, h, t) {
  ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - h); ctx.stroke();
  ctx.strokeStyle = '#a3835a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - h); ctx.stroke();
  const cols = ['#c8472f', '#f0d58a', '#2f6fb0', '#f0d58a'];
  cols.forEach((col, i) => {
    const y = base - h + 22 + i * 38, wv = Math.sin(t * 2.4 + i) * 6;
    ctx.beginPath(); ctx.moveTo(x + 4, y); ctx.quadraticCurveTo(x + 36, y - 8 + wv, x + 70, y + wv); ctx.lineTo(x + 66, y + 24 + wv); ctx.quadraticCurveTo(x + 36, y + 20 + wv, x + 4, y + 26);
    chunk(ctx, col, 4);
    ctx.fillStyle = hexA(C.ink, 0.5); ctx.beginPath(); ctx.arc(x + 30, y + 12 + wv * 0.6, 5, 0, 7); ctx.fill();
  });
}

export function lampPost(ctx, x, base, h, lit = false) {
  ctx.strokeStyle = C.ink; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - h); ctx.stroke();
  ctx.strokeStyle = '#33465c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - h); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(x - 15, base - h - 34, 30, 36, 5); chunk(ctx, lit ? '#ffd27a' : '#25344a', 4);
  poly(ctx, [[x - 20, base - h - 34], [x + 20, base - h - 34], [x, base - h - 52]], '#1a2a40', C.ink, 4);
  if (lit) glow(ctx, x, base - h - 16, 130, C.lamp, 0.9);
}

export function gullShape(ctx, x, y, s = 1, flap = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 30, 19, 0, 0, 7); chunk(ctx, C.gull, 4.5);
  ctx.beginPath(); ctx.moveTo(-26, -4); ctx.lineTo(-52, -14 - flap * 20); ctx.lineTo(-28, 10); ctx.closePath(); chunk(ctx, '#9db0b8', 3.5);
  ctx.beginPath(); ctx.ellipse(-4, 2, 18, 11, 0.2 - flap * 0.8, 0, 7); ctx.fillStyle = '#a9bac2'; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(24, -16, 11, 0, 7); chunk(ctx, C.gull, 4.5);
  ctx.beginPath(); ctx.moveTo(33, -18); ctx.lineTo(51, -12); ctx.lineTo(33, -9); ctx.closePath(); chunk(ctx, C.lamp, 3);
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(27, -19, 3, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillRect(27, -21, 2, 2);
  ctx.restore();
}
