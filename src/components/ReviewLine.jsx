import { useBundle } from '../state/BundleContext.jsx';
import { PlanShieldIcon } from './Icons.jsx';
import { PlanName } from './PlanName.jsx';
import { Price } from './Price.jsx';
import { QuantityStepper } from './QuantityStepper.jsx';
import styles from './ReviewPanel.module.css';

/** One line of the review panel: a single product variant (or the plan). */
export function ReviewLine({ line }) {
  const { catalog, setQuantity } = useBundle();
  const { product, variant } = line;

  if (line.isPlan) {
    return (
      <li className={`${styles.line} ${styles.planLine}`}>
        <span className={styles.planName}>
          <PlanShieldIcon className={styles.planIcon} />
          <PlanName product={product} />
        </span>
        <Price
          className={styles.linePrice}
          tone="review"
          layout="auto"
          suffix={`/${product.billingPeriod}`}
          cents={line.lineCents}
          compareCents={line.lineCompareCents}
        />
      </li>
    );
  }

  const label = variant ? `${product.name}, ${variant.label}` : product.name;

  return (
    <li className={styles.line}>
      <span className={styles.thumb}>
        <img src={line.image} alt="" width="40" height="40" />
      </span>
      <span className={styles.lineName}>
        {product.name}
        {variant && <span className={styles.variant}>{variant.label}</span>}
      </span>
      <QuantityStepper
        size="sm"
        value={line.quantity}
        label={label}
        max={catalog.maxQuantityPerVariant}
        disabled={line.locked}
        onChange={(next) => setQuantity(product.id, line.variantId, next)}
      />
      <Price
        className={styles.linePrice}
        tone="review"
        layout="auto"
        cents={line.lineCents}
        compareCents={line.lineCompareCents}
      />
    </li>
  );
}
