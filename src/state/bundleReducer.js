import { findVariant, isAutoManaged, variantIds } from '../lib/catalog.js';

// Build state from the seed (initialSelection or a saved system).
// Drops anything that doesn't match the catalog anymore.
export function createInitialState(catalog, seed = {}) {
  const quantities = {};
  const activeVariants = {};
  const maxQty = catalog.maxQuantityPerVariant;

  for (const [productId, byVariant] of Object.entries(seed.quantities ?? {})) {
    const product = catalog.productsById[productId];
    if (!product || isAutoManaged(product) || typeof byVariant !== 'object' || !byVariant) continue;
    const allowed = new Set(variantIds(product));
    for (const [variantId, qty] of Object.entries(byVariant)) {
      const n = Math.min(maxQty, Math.max(0, Math.floor(Number(qty))));
      if (allowed.has(variantId) && n > 0) {
        quantities[productId] ??= {};
        quantities[productId][variantId] = n;
      }
    }
  }

  for (const product of Object.values(catalog.productsById)) {
    if (!product.variants?.length) continue;
    const requested = seed.activeVariants?.[product.id];
    // Default the card to a variant the shopper already has, else the first one.
    const firstWithQty = product.variants.find((v) => quantities[product.id]?.[v.id] > 0);
    activeVariants[product.id] = findVariant(product, requested)
      ? requested
      : (firstWithQty ?? product.variants[0]).id;
  }

  // Single-select steps (the plan) keep at most one product.
  for (const step of catalog.steps) {
    if (step.selection !== 'single') continue;
    const chosen = step.products.filter((p) => quantities[p.id]);
    chosen.slice(1).forEach((p) => delete quantities[p.id]);
  }

  const openStepId =
    seed.openStepId === null || catalog.stepsById[seed.openStepId]
      ? (seed.openStepId ?? null)
      : catalog.steps[0].id;

  return { openStepId, quantities, activeVariants };
}

export function createBundleReducer(catalog) {
  const maxQty = catalog.maxQuantityPerVariant;

  return function bundleReducer(state, action) {
    switch (action.type) {
      case 'setQuantity': {
        const { productId, variantId } = action;
        const product = catalog.productsById[productId];
        if (!product || isAutoManaged(product) || !variantIds(product).includes(variantId)) {
          return state;
        }
        const quantity = Math.min(maxQty, Math.max(0, Math.floor(action.quantity)));
        const quantities = { ...state.quantities };

        if (catalog.stepsById[product.stepId].selection === 'single' && quantity > 0) {
          for (const sibling of catalog.stepsById[product.stepId].products) delete quantities[sibling.id];
        }

        const byVariant = { ...quantities[productId] };
        if (quantity > 0) byVariant[variantId] = quantity;
        else delete byVariant[variantId];

        if (Object.keys(byVariant).length) quantities[productId] = byVariant;
        else delete quantities[productId];

        return { ...state, quantities };
      }

      case 'selectVariant': {
        const product = catalog.productsById[action.productId];
        if (!product || !findVariant(product, action.variantId)) return state;
        return {
          ...state,
          activeVariants: { ...state.activeVariants, [action.productId]: action.variantId },
        };
      }

      case 'toggleStep':
        return { ...state, openStepId: state.openStepId === action.stepId ? null : action.stepId };

      case 'openStep':
        return { ...state, openStepId: action.stepId };

      case 'hydrate':
        return createInitialState(catalog, action.state);

      default:
        return state;
    }
  };
}
