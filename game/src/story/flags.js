// The whole save-able world state: current scene, story flags, inventory, and the item in Edda's hand.
export const state = { scene: 'foyer', flags: {}, inv: ['lantern'], held: null };

/** Transient animation state (not saved): Hester's flicker, the panel opening, the ending card. */
export const fx = { flicker: 0, reveal: 0, card: false, hush: 0 };

const listeners = [];
export const onChange = (fn) => listeners.push(fn);
const changed = () => listeners.forEach((fn) => fn());

export const flag = (name) => !!state.flags[name];
export function setFlag(name, value = true) { state.flags[name] = value; changed(); }

export function loadState(saved) {
  state.scene = saved.scene; state.flags = saved.flags; state.inv = saved.inv; state.held = null;
  fx.reveal = saved.flags.solved ? 1 : 0;
}
export function resetState() {
  state.scene = 'foyer'; state.flags = {}; state.inv = ['lantern']; state.held = null; fx.reveal = 0; fx.flicker = 0;
  changed();
}
export function touch() { changed(); }

/** Hester trusts Edda only if the door was shut for her and the lantern never went in her face. */
export const trusted = () => flag('kind') && !flag('rude');
