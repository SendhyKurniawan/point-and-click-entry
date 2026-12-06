// Automatic save to localStorage; any failure (private mode, quota) is silently ignored so play never stops.
import { state, loadState } from '../story/flags.js';

const KEY = 'saltmere-lamplighter-v1';

export function saveGame() {
  try { localStorage.setItem(KEY, JSON.stringify({ scene: state.scene, flags: state.flags, inv: state.inv })); } catch { /* ignore */ }
}

export function hasSave() {
  try { return !!localStorage.getItem(KEY); } catch { return false; }
}

export function loadGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (!saved || !saved.scene) return false;
    loadState(saved);
    return true;
  } catch { return false; }
}

export function clearSave() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
