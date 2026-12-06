// Painter's tools: seeded random, gradients, glows, lantern light, dust, grain, vignette, text pills. Everything is deterministic.
import { C, hexA } from './palette.js';

export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function vGrad(ctx, y, h, stops, x = 0, w = 1280) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function glow(ctx, x, y, r, hex, a = 1, sy = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, sy);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, hexA(hex, a));
  g.addColorStop(0.45, hexA(hex, a * 0.35));
  g.addColorStop(1, hexA(hex, 0));
  ctx.fillStyle = g;
  ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.restore();
}

export function poly(ctx, pts, fill, stroke, lw = 4) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.stroke(); }
}

export function chunk(ctx, fill, lw = 5) {
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = lw; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
}

/** A drifting mist bank: soft puffs along a band, moving slowly with time t. */
export function fogBand(ctx, y, h, t, a, seed = 1, hex = C.mist, speed = 14) {
  const r = seeded(seed);
  for (let i = 0; i < 9; i++) {
    const x = ((r() * 1700 + t * speed * (0.6 + r())) % 1700) - 210;
    glow(ctx, x, y + r() * h, 150 + r() * 190, hex, a * (0.55 + r() * 0.45), 0.34);
  }
}

/** Additive light: brightens what is already painted instead of tinting it. */
export function light(ctx, x, y, r, hex, a = 1, sy = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, x, y, r, hex, a, sy); ctx.restore();
}

/** A wedge of warm light leaving (x, y) at `ang`, additive, fading with distance. */
export function beam(ctx, x, y, ang, len, spread, a, hex = '#ffd48a') {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.translate(x, y); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, 0, len, 0);
  g.addColorStop(0, hexA(hex, a)); g.addColorStop(1, hexA(hex, 0));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(len, -spread); ctx.lineTo(len, spread); ctx.lineTo(0, 6); ctx.fill();
  ctx.restore();
}

/** Dust motes drifting round (x, y): seeded, so a frozen clock paints the same specks every time. */
export function dust(ctx, x, y, t, n = 46, spread = 330) {
  const r = seeded(31);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * spread, ph = r() * 9, sz = 1.2 + r() * 2.2;
    const px = x + Math.cos(a) * d * 1.3 + Math.sin(t * 0.3 + ph) * 14, py = y + Math.sin(a) * d * 0.7 + ((t * (4 + r() * 6) + ph * 40) % 60) - 30;
    ctx.fillStyle = `rgba(255,224,170,${(0.35 + 0.3 * Math.sin(t * 1.3 + ph)) * (1 - d / (spread * 1.1))})`;
    ctx.fillRect(px, py, sz, sz);
  }
  ctx.restore();
}

let grainCache = null;
function grainTile() {
  if (grainCache) return grainCache;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const d = g.createImageData(256, 256), r = seeded(77);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = r() * 255;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
    d.data[i + 3] = 26;
  }
  g.putImageData(d, 0, 0);
  return (grainCache = c);
}

/** Film grain and a vignette that pulls the eye to one focal point. */
export function finish(ctx, fx, fy, t = 0) {
  ctx.save();
  ctx.translate(Math.floor(t * 31) % 256, Math.floor(t * 17) % 256);
  ctx.fillStyle = ctx.createPattern(grainTile(), 'repeat');
  ctx.fillRect(-256, -256, 1536, 1056);
  ctx.restore();
  const g = ctx.createRadialGradient(fx, fy, 300, 640, 420, 980);
  g.addColorStop(0, 'rgba(3,6,16,0)');
  g.addColorStop(1, 'rgba(3,6,16,0.5)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 800);
}

export function wrapText(ctx, text, maxW) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxW) { lines.push(line); line = word; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

/** A dark rounded label with bright text; returns its width. Anchor is the bottom-centre unless left is true. */
export function pill(ctx, text, x, y, size = 24, fg = C.cream, bg = 'rgba(8,16,30,0.86)', border = C.brass) {
  ctx.font = `bold ${size}px Georgia, serif`;
  const w = ctx.measureText(text).width + 26, h = size + 14;
  x = Math.min(1272 - w / 2, Math.max(8 + w / 2, x));
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h, w, h, h / 2);
  ctx.fillStyle = bg; ctx.fill();
  ctx.lineWidth = 2.5; ctx.strokeStyle = border; ctx.stroke();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y - h / 2 + 1);
  return w;
}
