import { findVariant, isAutoManaged, productImage } from '../lib/catalog.js';
import { savingsPercent, toCents } from '../lib/money.js';
import { useBundle } from '../state/BundleContext.jsx';
import { Price } from './Price.jsx';
import { QuantityStepper } from './QuantityStepper.jsx';
import { VariantSelector } from './VariantSelector.jsx';
import styles from './ProductCard.module.css';

export function ProductCard({ product }) {
  const { catalog, getQuantity, getActiveVariant, setQuantity, selectVariant } = useBundle();

  const activeVariantId = getActiveVariant(product.id);
  const activeVariant = findVariant(product, activeVariantId);
  // The stepper is bound to whichever variant is active.
  const quantity = getQuantity(product.id, activeVariantId);
  // "Selected" means any variant of this product is in the system.
  const selected =
    quantity > 0 ||
    (product.variants ?? []).some((v) => getQuantity(product.id, v.id) > 0);

  const locked = isAutoManaged(product);
  const savings = product.showSavingsBadge ? savingsPercent(product.price, product.compareAtPrice) : 0;
  const stepperLabel = activeVariant ? `${product.name}, ${activeVariant.label}` : product.name;
  const titleId = `product-${product.id}-title`;

  return (
    <article className={`${styles.card} ${selected ? styles.selected : ''}`} aria-labelledby={titleId}>
      <div className={styles.inner}>
        {savings > 0 && <span className={styles.badge}>Save {savings}%</span>}

        <div className={styles.media}>
          <img
            src={productImage(product, activeVariantId)}
            alt={activeVariant ? `${product.name} in ${activeVariant.label}` : product.name}
            width="120"
            height="120"
          />
        </div>

        <div className={styles.body}>
          <h3 className={styles.title} id={titleId}>
            {product.name}
          </h3>
          <p className={styles.description}>
            {product.description}{' '}
            <a className={styles.learnMore} href={product.learnMoreUrl}>
              Learn More<span className="visually-hidden"> about {product.name}</span>
            </a>
          </p>

          {product.variants?.length > 0 && (
            <VariantSelector
              product={product}
              activeVariantId={activeVariantId}
              onSelect={(variantId) => selectVariant(product.id, variantId)}
            />
          )}

          <div className={styles.footer}>
            <QuantityStepper
              value={quantity}
              onChange={(next) => setQuantity(product.id, activeVariantId, next)}
              label={stepperLabel}
              max={catalog.maxQuantityPerVariant}
              disabled={locked}
            />
            <Price
              className={styles.price}
              layout="auto"
              cents={toCents(product.price)}
              compareCents={product.compareAtPrice ? toCents(product.compareAtPrice) : null}
            />
          </div>
          {locked && <p className={styles.note}>Added automatically when you choose a sensor.</p>}
        </div>
      </div>
    </article>
  );
}
