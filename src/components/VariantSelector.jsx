import styles from './VariantSelector.module.css';

/**
 * Colour chips. Picking a chip only changes which variant the card's stepper
 * edits; quantities already added for other colours are left alone.
 */
export function VariantSelector({ product, activeVariantId, onSelect }) {
  return (
    <div className={styles.chips} role="radiogroup" aria-label={`${product.name} color`}>
      {product.variants.map((variant) => {
        const active = variant.id === activeVariantId;
        return (
          <button
            key={variant.id}
            type="button"
            role="radio"
            aria-checked={active}
            className={`${styles.chip} ${active ? styles.active : ''}`}
            onClick={() => onSelect(variant.id)}
          >
            <img className={styles.thumb} src={variant.image} alt="" width="18" height="18" />
            {variant.label}
          </button>
        );
      })}
    </div>
  );
}
