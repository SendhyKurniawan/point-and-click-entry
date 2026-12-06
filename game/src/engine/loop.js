// The frame loop: calls update(dt) then draw(t) every animation frame. A frozen clock keeps staged screenshots identical.
export function startLoop(update, draw, frozenAt = null) {
  let last = performance.now();
  let t = frozenAt ?? 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (frozenAt === null) t += dt;
    update(dt);
    draw(t);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
