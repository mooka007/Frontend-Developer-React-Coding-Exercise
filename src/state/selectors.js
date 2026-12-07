import { DEFAULT_VARIANT, findVariant, isAutoManaged, isPlan, productImage, variantIds } from '../lib/catalog.js';
import { toCents } from '../lib/money.js';

const storedQuantity = (state, productId, variantId) =>
  state.quantities[productId]?.[variantId] ?? 0;

function anyOtherSelectedInStep(catalog, state, product) {
  const step = catalog.stepsById[product.stepId];
  return step.products.some(
    (p) =>
      p.id !== product.id &&
      !isAutoManaged(p) &&
      variantIds(p).some((v) => storedQuantity(state, p.id, v) > 0),
  );
}

/** The quantity of one variant, including derived quantities (the required hub). */
export function getQuantity(catalog, state, productId, variantId = DEFAULT_VARIANT) {
  const product = catalog.productsById[productId];
  if (isAutoManaged(product)) {
    return variantId === DEFAULT_VARIANT && anyOtherSelectedInStep(catalog, state, product) ? 1 : 0;
  }
  return storedQuantity(state, productId, variantId);
}

export function getProductQuantity(catalog, state, productId) {
  const product = catalog.productsById[productId];
  return variantIds(product).reduce((sum, v) => sum + getQuantity(catalog, state, productId, v), 0);
}

export function getActiveVariant(catalog, state, productId) {
  const product = catalog.productsById[productId];
  if (!product.variants?.length) return DEFAULT_VARIANT;
  const active = state.activeVariants[productId];
  return findVariant(product, active) ? active : product.variants[0].id;
}

/** Number of distinct products chosen in a step (variants of one product count once). */
export function getSelectedCount(catalog, state, stepId) {
  return catalog.stepsById[stepId].products.filter(
    (p) => getProductQuantity(catalog, state, p.id) > 0,
  ).length;
}

// Review lines grouped by category, one line per variant with qty > 0.
export function getReviewGroups(catalog, state) {
  const groups = new Map(catalog.reviewGroupOrder.map((name) => [name, []]));

  for (const step of catalog.steps) {
    for (const product of step.products) {
      for (const variantId of variantIds(product)) {
        const quantity = getQuantity(catalog, state, product.id, variantId);
        if (quantity <= 0) continue;

        const unitCents = toCents(product.price);
        const compareCents = toCents(product.compareAtPrice);
        const line = {
          key: `${product.id}:${variantId}`,
          product,
          variantId,
          variant: findVariant(product, variantId),
          image: productImage(product, variantId),
          quantity,
          isPlan: isPlan(product),
          locked: isAutoManaged(product),
          lineCents: unitCents * quantity,
          lineCompareCents: compareCents > unitCents ? compareCents * quantity : null,
        };

        if (!groups.has(step.reviewGroup)) groups.set(step.reviewGroup, []);
        groups.get(step.reviewGroup).push(line);
      }
    }
  }

  return [...groups]
    .map(([name, lines]) => ({ name, lines }))
    .filter((group) => group.lines.length > 0);
}

// Total includes the plan's first month. Shipping is free and not counted in savings.
export function getTotals(catalog, state) {
  let totalCents = 0;
  let compareCents = 0;

  for (const group of getReviewGroups(catalog, state)) {
    for (const line of group.lines) {
      totalCents += line.lineCents;
      compareCents += line.lineCompareCents ?? line.lineCents;
    }
  }

  totalCents += toCents(catalog.shipping.price);
  compareCents += toCents(catalog.shipping.price);

  const months = catalog.financing.months;
  return {
    totalCents,
    compareCents,
    savingsCents: compareCents - totalCents,
    monthlyCents: Math.ceil(totalCents / months),
  };
}
