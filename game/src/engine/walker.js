// Edda's legs: a point that eases toward a target inside the scene's walkable floor, the instant you click.
export function makeWalker(x, y) {
  return { x, y, tx: x, ty: y, v: 0, walking: false, face: 1, phase: 0, run: false };
}

export function clampTo(b, x, y) {
  return [Math.max(b.x0, Math.min(b.x1, x)), Math.max(b.y0, Math.min(b.y1, y))];
}

export function walkTo(w, b, x, y, run = false) {
  [w.tx, w.ty] = clampTo(b, x, y);
  w.run = run;
  w.walking = Math.hypot(w.tx - w.x, w.ty - w.y) > 3;
  if (w.walking) { w.v = Math.max(w.v, 140); if (Math.abs(w.tx - w.x) > 4) w.face = w.tx > w.x ? 1 : -1; }
}

export function snapTo(w, x, y) { w.x = w.tx = x; w.y = w.ty = y; w.walking = false; w.v = 0; }

export function faceToward(w, x) { w.face = x >= w.x ? 1 : -1; }

/** Depth scale: Edda is bigger near the front of the floor, smaller near the back. */
export function depthScale(b, y) { return 1.08 + 0.24 * ((y - b.y0) / Math.max(1, b.y1 - b.y0)); }

/** Returns true on the frame Edda arrives. */
export function stepWalker(w, dt) {
  if (!w.walking) { w.v = 0; return false; }
  const dx = w.tx - w.x, dy = w.ty - w.y, d = Math.hypot(dx, dy);
  const top = w.run ? 640 : 380;
  w.v = Math.min(top, w.v + 2600 * dt);
  const eased = Math.min(w.v, 70 + d * 6);
  const step = eased * dt;
  w.phase += dt * (w.run ? 17 : 11);
  if (step >= d || d < 2) { w.x = w.tx; w.y = w.ty; w.walking = false; w.v = 0; return true; }
  w.x += (dx / d) * step; w.y += (dy / d) * step;
  return false;
}
