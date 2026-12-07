// Only selections are saved (no prices), so a restored system uses current prices.
export const STORAGE_KEY = 'bundle-builder:saved-system';
const VERSION = 1;

export function saveSystem(state, storage = globalThis.localStorage) {
  const payload = {
    version: VERSION,
    savedAt: new Date().toISOString(),
    state: {
      openStepId: state.openStepId,
      quantities: state.quantities,
      activeVariants: state.activeVariants,
    },
  };
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    // Private mode, quota exceeded or storage disabled.
    return false;
  }
}

/** Returns the saved selection, or null when there is nothing usable. */
export function loadSystem(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return null;
    const payload = JSON.parse(raw);
    if (payload?.version !== VERSION || typeof payload.state !== 'object') return null;
    return payload.state;
  } catch {
    return null;
  }
}
