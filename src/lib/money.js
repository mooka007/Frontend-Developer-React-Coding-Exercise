/** Prices live in the JSON as dollars; all arithmetic happens in integer cents. */
export const toCents = (dollars) => Math.round((dollars ?? 0) * 100);

const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});

export const formatCents = (cents) => formatter.format(cents / 100);

/** "Save 22%"-style percentage, rounded down so we never overstate a discount. */
export function savingsPercent(price, compareAtPrice) {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.floor((1 - toCents(price) / toCents(compareAtPrice)) * 100);
}
