// Set dressing shared by the rooms: the room shell, windows, clock, frames, doorways, shelves, chairs, candles, cobwebs.
import { C, hexA } from './palette.js';
import { chunk, glow, poly, seeded, vGrad } from './paintKit.js';

/** Walls with a faint stripe, wainscot panels, cornice, skirting and a lit-from-the-front plank floor. */
export function room(ctx, o) {
  const r = seeded(o.seed);
  vGrad(ctx, 0, 600, [[0, o.top], [1, o.bot]]);
  ctx.fillStyle = hexA(o.stripe || '#8fa8d8', 0.07);
  for (let x = 10; x < 1280; x += 70) ctx.fillRect(x, 0, 30, 470);
  for (let i = 0; i < 140; i++) { ctx.fillStyle = hexA('#b8c8f0', 0.05 + r() * 0.05); ctx.beginPath(); ctx.arc(r() * 1280, 30 + r() * 430, 2 + r() * 3, 0, 7); ctx.fill(); }
  vGrad(ctx, 470, 128, [[0, o.wain], [1, o.wainLow]]);
  for (let x = 20; x < 1280; x += 156) { ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 3; ctx.strokeRect(x, 494, 120, 78); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.strokeRect(x + 3, 497, 120, 78); }
  ctx.fillStyle = C.ink; ctx.fillRect(0, 462, 1280, 12); ctx.fillStyle = hexA(C.brass, 0.5); ctx.fillRect(0, 464, 1280, 3);
  ctx.fillStyle = C.ink; ctx.fillRect(0, 0, 1280, 30); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(0, 26, 1280, 4);
  ctx.fillStyle = C.ink; ctx.fillRect(0, 586, 1280, 14); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(0, 586, 1280, 3);
  planks(ctx, 600, 800, o.seed + 1, o.floorA, o.floorB, 8);
  vGrad(ctx, 600, 60, [[0, 'rgba(0,0,0,0.35)'], [1, 'rgba(0,0,0,0)']]);
}

export function planks(ctx, y0, y1, seed, base, hi, rows = 9) {
  const r = seeded(seed);
  for (let i = 0; i < rows; i++) {
    const a = y0 + (y1 - y0) * Math.pow(i / rows, 1.35), b = y0 + (y1 - y0) * Math.pow((i + 1) / rows, 1.35);
    ctx.fillStyle = i % 2 ? base : hi; ctx.fillRect(0, a, 1280, b - a);
    ctx.fillStyle = 'rgba(4,6,14,0.55)'; ctx.fillRect(0, b - 2, 1280, 3);
    for (let x = r() * 200 - 100; x < 1300; x += 170 + r() * 150) ctx.fillRect(x, a, 3, b - a);
  }
}

export function window_(ctx, x, y, w, h, moon = true) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, [w / 2, w / 2, 4, 4]); chunk(ctx, '#0a1430', 6);
  ctx.save(); ctx.beginPath(); ctx.roundRect(x + 5, y + 5, w - 10, h - 10, [w / 2, w / 2, 2, 2]); ctx.clip();
  vGrad(ctx, y, h, [[0, '#14244c'], [1, '#42608c']], x, w);
  if (moon) { glow(ctx, x + w * 0.62, y + h * 0.32, w * 0.8, '#cfe6ff', 0.5); ctx.beginPath(); ctx.arc(x + w * 0.62, y + h * 0.32, w * 0.13, 0, 7); ctx.fillStyle = '#f2f8ff'; ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * 0.5); ctx.lineTo(x + w, y + h * 0.5); ctx.stroke();
  ctx.fillStyle = hexA(C.velvet, 0.9); poly(ctx, [[x - 22, y - 10], [x + 14, y - 10], [x + 10, y + h + 30], [x - 26, y + h + 30]], '#4a2030', C.ink, 4);
  poly(ctx, [[x + w + 22, y - 10], [x + w - 14, y - 10], [x + w - 10, y + h + 30], [x + w + 26, y + h + 30]], '#4a2030', C.ink, 4);
}

/** Moonlight falling from a window onto the floor, additive so it never greys the painting. */
export function moonSpill(ctx, x, w, a = 0.16) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(0, 500, 0, 780); g.addColorStop(0, `rgba(150,190,255,${a})`); g.addColorStop(1, 'rgba(150,190,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, 590); ctx.lineTo(x + w, 590); ctx.lineTo(x + w + 140, 780); ctx.lineTo(x - 60, 780); ctx.fill(); ctx.restore();
}

/** Tall case clock stopped at 3:17.  */
export function grandClock(ctx, x, base, h) {
  const w = 130, top = base - h;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.ellipse(x, base + 4, 90, 12, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.roundRect(x - w / 2 - 14, base - 40, w + 28, 40, 4); chunk(ctx, '#4a3022', 5);
  ctx.beginPath(); ctx.roundRect(x - w / 2, top + 100, w, h - 140, 4); chunk(ctx, '#5c3c2a', 5);
  ctx.beginPath(); ctx.roundRect(x - 36, top + 150, 72, h - 230, 6); chunk(ctx, '#17202e', 4);
  glow(ctx, x - 18, top + 220, 50, '#7fa0c8', 0.18);
  ctx.beginPath(); ctx.moveTo(x - 22, top + 160); ctx.lineTo(x - 22, base - 100); ctx.strokeStyle = 'rgba(217,162,60,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, base - 126, 15, 0, 7); chunk(ctx, '#9a7a30', 3);
  ctx.beginPath(); ctx.roundRect(x - w / 2 - 8, top + 20, w + 16, 92, [40, 40, 4, 4]); chunk(ctx, '#684430', 5);
  ctx.beginPath(); ctx.arc(x, top + 72, 42, 0, 7); chunk(ctx, '#e9dcb8', 5);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5;
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(x + Math.sin(a) * 33, top + 72 - Math.cos(a) * 33); ctx.lineTo(x + Math.sin(a) * 39, top + 72 - Math.cos(a) * 39); ctx.stroke(); }
  ctx.lineWidth = 4.5; ctx.lineCap = 'round'; // 3:17: hour hand just past three, minute hand on the three-and-a-bit
  ctx.beginPath(); ctx.moveTo(x, top + 72); ctx.lineTo(x + 20, top + 74); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, top + 72); ctx.lineTo(x + 12, top + 37); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - w / 2 - 8, top + 22); ctx.lineTo(x, top - 22); ctx.lineTo(x + w / 2 + 8, top + 22); chunk(ctx, '#4a3022', 5);
}

/** Scratches round the latch, shown once the lantern has looked closely. */
export function clockScratches(ctx, x, base) {
  ctx.strokeStyle = 'rgba(255,225,170,0.9)'; ctx.lineWidth = 2;
  for (const [a, b, c, d] of [[-34, -138, -10, -118], [-32, -118, -6, -134], [-30, -128, -12, -146], [-38, -150, -16, -124]]) { ctx.beginPath(); ctx.moveTo(x + a, base + b); ctx.lineTo(x + c, base + d); ctx.stroke(); }
}

/** A gilt frame holding a dim figure: head and shoulders in dark oils. `plate` adds the name plate below. */
export function portrait(ctx, x, y, w, h, plate, tone = '#6a5a48') {
  ctx.beginPath(); ctx.roundRect(x - 12, y - 12, w + 24, h + 24, 8); chunk(ctx, '#8a6a2a', 6);
  ctx.beginPath(); ctx.rect(x, y, w, h); chunk(ctx, '#22222c', 3);
  vGrad(ctx, y, h, [[0, '#3a3a46'], [1, '#1a1a24']], x, w);
  ctx.beginPath(); ctx.ellipse(x + w / 2, y + h * 0.86, w * 0.42, h * 0.3, 0, Math.PI, 0); ctx.fillStyle = '#16161e'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + w / 2, y + h * 0.38, w * 0.17, h * 0.17, 0, 0, 7); ctx.fillStyle = tone; ctx.fill();
  ctx.fillStyle = '#16161e'; ctx.fillRect(x + w * 0.5 - 8, y + h * 0.5, 16, 12);
  ctx.fillStyle = 'rgba(180,190,200,0.12)'; ctx.fillRect(x, y, w, h); // dust
  if (plate) { ctx.beginPath(); ctx.roundRect(x + w / 2 - 38, y + h + 20, 76, 22, 3); chunk(ctx, '#b8923a', 3); ctx.strokeStyle = '#3a2a10'; ctx.lineWidth = 2; for (const k of [-24, -6, 10, 26]) { ctx.beginPath(); ctx.moveTo(x + w / 2 + k, y + h + 26); ctx.lineTo(x + w / 2 + k + 12, y + h + 38); ctx.stroke(); } }
}

/** A dark doorway or arch with a frame; `glowCol` hints at the room beyond. */
export function doorway(ctx, x, y, w, h, glowCol = '#2a3a60') {
  ctx.beginPath(); ctx.roundRect(x - 14, y - 14, w + 28, h + 14, [w / 2 + 14, w / 2 + 14, 0, 0]); chunk(ctx, '#3a2a22', 6);
  ctx.beginPath(); ctx.roundRect(x, y, w, h, [w / 2, w / 2, 0, 0]); ctx.fillStyle = '#05070e'; ctx.fill();
  ctx.save(); ctx.clip(); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#06091a'); g.addColorStop(1, glowCol); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.restore();
}

export function bookshelf(ctx, x, y, w, h, seed, gapAt = -1) {
  const r = seeded(seed);
  ctx.beginPath(); ctx.rect(x, y, w, h); chunk(ctx, '#3a2a22', 6);
  const rows = Math.round(h / 92);
  for (let i = 0; i < rows; i++) {
    const sy = y + 8 + i * (h - 16) / rows, sh = (h - 16) / rows;
    ctx.fillStyle = '#0a0c14'; ctx.fillRect(x + 8, sy, w - 16, sh - 8);
    for (let bx = x + 12, k = 0; bx < x + w - 22; k++) {
      const bw = 12 + r() * 14, bh = sh - 16 - r() * 26, col = ['#5a2a36', '#2a4a5a', '#5a4a2a', '#3a3a6a', '#2a5a44', '#6a5238'][Math.floor(r() * 6)];
      if (!(i === 1 && k === gapAt)) { ctx.fillStyle = col; ctx.fillRect(bx, sy + sh - 8 - bh, bw, bh); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(bx + 2, sy + sh - 8 - bh, 2, bh); ctx.fillStyle = hexA('#c8d0d8', 0.2); ctx.fillRect(bx, sy + sh - 8 - bh, bw, 4); }
      bx += bw + 2;
    }
    ctx.fillStyle = '#5a4030'; ctx.fillRect(x + 4, sy + sh - 8, w - 8, 8);
  }
}

export function chair(ctx, x, y, s = 1, col = C.velvet) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.roundRect(-34, -150, 68, 92, [20, 20, 4, 4]); chunk(ctx, col, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(-26, -142, 10, 76);
  ctx.beginPath(); ctx.roundRect(-40, -62, 80, 24, 6); chunk(ctx, col, 5);
  for (const k of [-34, 30]) { ctx.fillStyle = C.ink; ctx.fillRect(k, -40, 8, 40); }
  ctx.restore();
}

export function candlestick(ctx, x, y, lit = false, t = 0) {
  ctx.fillStyle = C.brass; ctx.fillRect(x - 3, y - 40, 6, 40); ctx.beginPath(); ctx.ellipse(x, y, 13, 4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#efe6cc'; ctx.fillRect(x - 5, y - 70, 10, 32); ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.strokeRect(x - 5, y - 70, 10, 32);
  if (lit) { glow(ctx, x, y - 82, 50, '#ffd890', 0.7); ctx.beginPath(); ctx.ellipse(x, y - 80, 4, 8 + Math.sin(t * 9 + x) * 1.5, 0, 0, 7); ctx.fillStyle = '#fff2c0'; ctx.fill(); }
}

export function cobweb(ctx, x, y, s, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s); ctx.strokeStyle = 'rgba(220,230,245,0.28)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) { const a = i * Math.PI / 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 90, Math.sin(a) * 90); ctx.stroke(); }
  for (let k = 1; k < 5; k++) { ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = i * Math.PI / 8; ctx.lineTo(Math.cos(a) * 20 * k, Math.sin(a) * 20 * k + (i % 2 ? 4 : 0)); } ctx.stroke(); }
  ctx.restore();
}
