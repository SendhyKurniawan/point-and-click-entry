// Mouse and keyboard, translated into the 1280x800 canvas space. Handlers are registered by the game, not hard-wired here.
export const mouse = { x: 640, y: 400, seen: false };
export const keys = new Set();

export function bindInput(canvas, on) {
  const toCanvas = (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) / r.width) * 1280;
    mouse.y = ((e.clientY - r.top) / r.height) * 800;
    mouse.seen = true;
  };
  canvas.addEventListener('mousemove', toCanvas);
  canvas.addEventListener('mousedown', (e) => { toCanvas(e); on.click(mouse.x, mouse.y, e.button, e.detail > 1); e.preventDefault(); });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') e.preventDefault();
    if (!e.repeat) on.key(e.key, e);
    keys.add(e.key.toLowerCase());
  });
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
  window.addEventListener('blur', () => keys.clear());
}
