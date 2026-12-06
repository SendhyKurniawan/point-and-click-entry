// The whole save-able world state: current scene, story flags, inventory, and the item in Pim's hand.
export const state = { scene: 'quay', flags: {}, inv: ['pole'], held: null };

/** Transient animation state (not saved): gull flapping, beam spin, ending card, Odile climbing the stair. */
export const fx = { gullFlap: 0, beam: 0, odileUp: false, card: false };

const listeners = [];
export const onChange = (fn) => listeners.push(fn);
const changed = () => listeners.forEach((fn) => fn());

export const flag = (name) => !!state.flags[name];
export function setFlag(name, value = true) { state.flags[name] = value; changed(); }

export function loadState(saved) {
  state.scene = saved.scene; state.flags = saved.flags; state.inv = saved.inv; state.held = null;
}
export function resetState() {
  state.scene = 'quay'; state.flags = {}; state.inv = ['pole']; state.held = null;
  changed();
}
export function touch() { changed(); }
