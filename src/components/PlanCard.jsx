import { toCents } from '../lib/money.js';
import { useBundle } from '../state/BundleContext.jsx';
import { CheckIcon, PlanShieldIcon } from './Icons.jsx';
import { PlanName } from './PlanName.jsx';
import { Price } from './Price.jsx';
import styles from './PlanCard.module.css';

/** Plans are picked one at a time; picking the chosen plan again removes it. */
export function PlanCard({ product }) {
  const { getQuantity, setQuantity } = useBundle();
  const selected = getQuantity(product.id) > 0;

  return (
    <article className={`${styles.card} ${selected ? styles.selected : ''}`}>
      <header className={styles.header}>
        <PlanShieldIcon className={styles.logo} />
        <h3 className={styles.title}>
          <PlanName product={product} />
        </h3>
      </header>
      <p className={styles.description}>
        {product.description}{' '}
        <a className={styles.learnMore} href={product.learnMoreUrl}>
          Learn More<span className="visually-hidden"> about {product.name}</span>
        </a>
      </p>
      <ul className={styles.features}>
        {product.features.map((feature) => (
          <li key={feature}>
            <CheckIcon className={styles.check} />
            {feature}
          </li>
        ))}
      </ul>
      <div className={styles.footer}>
        <Price
          cents={toCents(product.price)}
          compareCents={product.compareAtPrice ? toCents(product.compareAtPrice) : null}
          suffix={`/${product.billingPeriod}`}
        />
        <button
          type="button"
          className={styles.select}
          aria-pressed={selected}
          onClick={() => setQuantity(product.id, 'default', selected ? 0 : 1)}
        >
          {selected ? (
            <>
              <CheckIcon className={styles.selectIcon} /> Selected
            </>
          ) : (
            'Select plan'
          )}
          <span className="visually-hidden"> {product.name}</span>
        </button>
      </div>
    </article>
  );
}
