import rawCatalog from '../data/catalog.json';

/** Key used for products that have no variant selector. */
export const DEFAULT_VARIANT = 'default';

// Index products/steps by id and tag each product with its stepId.
export function buildCatalog(raw) {
  const productsById = {};
  const stepsById = {};

  raw.steps.forEach((step, stepIndex) => {
    stepsById[step.id] = { ...step, index: stepIndex };
    step.products.forEach((product, order) => {
      productsById[product.id] = { ...product, stepId: step.id, order };
    });
  });

  return { ...raw, productsById, stepsById };
}

export const catalog = buildCatalog(rawCatalog);

/** Every variant id a product can hold a quantity for. */
export function variantIds(product) {
  return product.variants?.length ? product.variants.map((v) => v.id) : [DEFAULT_VARIANT];
}

export function findVariant(product, variantId) {
  return product.variants?.find((v) => v.id === variantId) ?? null;
}

export function productImage(product, variantId) {
  return findVariant(product, variantId)?.image ?? product.variants?.[0]?.image ?? product.image;
}

export function isPlan(product) {
  return product.kind === 'plan';
}

/** Products whose quantity is derived (e.g. the sensor hub) and cannot be edited. */
export function isAutoManaged(product) {
  return Boolean(product.requiredWhenAnySelectedInStep);
}
