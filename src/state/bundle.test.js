import { describe, expect, it } from 'vitest';
import { catalog } from '../lib/catalog.js';
import { createBundleReducer, createInitialState } from './bundleReducer.js';
import { getActiveVariant, getQuantity, getReviewGroups, getSelectedCount, getTotals } from './selectors.js';
import { loadSystem, saveSystem, STORAGE_KEY } from './storage.js';

const reducer = createBundleReducer(catalog);
const seeded = () => createInitialState(catalog, catalog.initialSelection);
const run = (state, ...actions) => actions.reduce(reducer, state);

function memoryStorage() {
  const data = new Map();
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
    raw: data,
  };
}

describe('initial state', () => {
  it('opens step 1 and matches the design’s selected counts', () => {
    const state = seeded();
    expect(state.openStepId).toBe('cameras');
    expect(getSelectedCount(catalog, state, 'cameras')).toBe(2);
    expect(getSelectedCount(catalog, state, 'plan')).toBe(1);
    expect(getSelectedCount(catalog, state, 'sensors')).toBe(2); // motion sensor + required hub
    expect(getSelectedCount(catalog, state, 'extras')).toBe(1);
  });

  it('groups review lines in design order', () => {
    const groups = getReviewGroups(catalog, seeded());
    expect(groups.map((g) => g.name)).toEqual(['Cameras', 'Sensors', 'Accessories', 'Plan']);
    expect(groups[1].lines.map((l) => l.product.id)).toEqual(['motion-sensor', 'sense-hub']);
  });

  it('drops unknown products, variants and bad quantities from a seed', () => {
    const state = createInitialState(catalog, {
      quantities: { nope: { default: 1 }, 'cam-v4': { purple: 3, white: -2, black: '2' }, 'sense-hub': { default: 5 } },
      openStepId: 'missing',
    });
    expect(state.quantities).toEqual({ 'cam-v4': { black: 2 } });
    expect(state.activeVariants['cam-v4']).toBe('black');
    expect(state.openStepId).toBe('cameras');
  });
});

describe('variants', () => {
  it('tracks each variant separately and binds the stepper to the active one', () => {
    let state = run(
      seeded(),
      { type: 'selectVariant', productId: 'floodlight-v2', variantId: 'white' },
      { type: 'setQuantity', productId: 'floodlight-v2', variantId: 'white', quantity: 2 },
      { type: 'selectVariant', productId: 'floodlight-v2', variantId: 'black' },
    );

    const active = getActiveVariant(catalog, state, 'floodlight-v2');
    expect(active).toBe('black');
    expect(getQuantity(catalog, state, 'floodlight-v2', active)).toBe(0);
    expect(getQuantity(catalog, state, 'floodlight-v2', 'white')).toBe(2);

    state = reducer(state, { type: 'setQuantity', productId: 'floodlight-v2', variantId: 'black', quantity: 1 });
    const cameraLines = getReviewGroups(catalog, state)[0].lines.map((l) => l.key);
    expect(cameraLines).toContain('floodlight-v2:white');
    expect(cameraLines).toContain('floodlight-v2:black');
    // Two colours of one product still count as one selected product.
    expect(getSelectedCount(catalog, state, 'cameras')).toBe(3);
  });

  it('clamps quantities to 0..max', () => {
    const state = run(
      seeded(),
      { type: 'setQuantity', productId: 'duo-doorbell', variantId: 'default', quantity: 99 },
      { type: 'setQuantity', productId: 'cam-v4', variantId: 'white', quantity: -1 },
    );
    expect(getQuantity(catalog, state, 'duo-doorbell')).toBe(catalog.maxQuantityPerVariant);
    expect(state.quantities['cam-v4']).toBeUndefined();
  });
});

describe('derived products and single-select steps', () => {
  it('adds the hub only while a sensor is selected, and it cannot be edited', () => {
    let state = reducer(seeded(), { type: 'setQuantity', productId: 'sense-hub', variantId: 'default', quantity: 4 });
    expect(getQuantity(catalog, state, 'sense-hub')).toBe(1);

    state = reducer(state, { type: 'setQuantity', productId: 'motion-sensor', variantId: 'default', quantity: 0 });
    expect(getQuantity(catalog, state, 'sense-hub')).toBe(0);
    expect(getSelectedCount(catalog, state, 'sensors')).toBe(0);
  });

  it('keeps one plan at a time', () => {
    const state = reducer(seeded(), { type: 'setQuantity', productId: 'cam-plus', variantId: 'default', quantity: 1 });
    expect(getQuantity(catalog, state, 'cam-plus')).toBe(1);
    expect(getQuantity(catalog, state, 'cam-unlimited')).toBe(0);
  });
});

describe('totals', () => {
  it('prices the seeded system (unit price × quantity, plan’s first month included)', () => {
    const totals = getTotals(catalog, seeded());
    // 27.98 + 2×34.98 + 2×29.99 + 0 (hub) + 2×20.98 + 9.99
    expect(totals.totalCents).toBe(20987);
    // 35.98 + 2×39.98 + 2×29.99 + 29.92 + 2×20.98 + 12.99
    expect(totals.compareCents).toBe(26079);
    expect(totals.savingsCents).toBe(5092);
  });

  it('recalculates as quantities change', () => {
    const before = getTotals(catalog, seeded()).totalCents;
    const after = getTotals(
      catalog,
      reducer(seeded(), { type: 'setQuantity', productId: 'duo-doorbell', variantId: 'default', quantity: 1 }),
    ).totalCents;
    expect(after - before).toBe(6998);
  });
});

describe('accordion', () => {
  it('toggles a step open and closed', () => {
    let state = reducer(seeded(), { type: 'toggleStep', stepId: 'plan' });
    expect(state.openStepId).toBe('plan');
    state = reducer(state, { type: 'toggleStep', stepId: 'plan' });
    expect(state.openStepId).toBeNull();
  });
});

describe('save for later', () => {
  it('round-trips the whole configuration', () => {
    const storage = memoryStorage();
    const state = run(
      seeded(),
      { type: 'selectVariant', productId: 'cam-v4', variantId: 'grey' },
      { type: 'setQuantity', productId: 'cam-v4', variantId: 'grey', quantity: 3 },
      { type: 'openStep', stepId: 'sensors' },
    );

    expect(saveSystem(state, storage)).toBe(true);
    const restored = createInitialState(catalog, loadSystem(storage));
    expect(restored).toEqual(state);
  });

  it('ignores corrupt or foreign payloads', () => {
    const storage = memoryStorage();
    storage.setItem(STORAGE_KEY, '{not json');
    expect(loadSystem(storage)).toBeNull();
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 99, state: {} }));
    expect(loadSystem(storage)).toBeNull();
  });

  it('reports failure when storage throws', () => {
    const storage = { setItem: () => { throw new Error('quota'); } };
    expect(saveSystem(seeded(), storage)).toBe(false);
  });
});
