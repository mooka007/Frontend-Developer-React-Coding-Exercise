import styles from './PlanName.module.css';

/** "Cam Unlimited" with the tier in brand colour, as in the design. */
export function PlanName({ product }) {
  return (
    <span className={styles.name}>
      {product.brand} <span className={styles.tier}>{product.tier}</span>
    </span>
  );
}
