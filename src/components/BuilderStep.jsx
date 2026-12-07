import { isPlan } from '../lib/catalog.js';
import { useBundle } from '../state/BundleContext.jsx';
import { stepIcons, TriangleIcon } from './Icons.jsx';
import { PlanCard } from './PlanCard.jsx';
import { ProductCard } from './ProductCard.jsx';
import styles from './BuilderStep.module.css';

export function BuilderStep({ step, stepNumber, stepCount, onNext }) {
  const { state, toggleStep, getSelectedCount } = useBundle();
  const open = state.openStepId === step.id;
  const selectedCount = getSelectedCount(step.id);
  const Icon = stepIcons[step.icon];
  const headerId = `step-${step.id}-header`;
  const panelId = `step-${step.id}-panel`;

  return (
    <section id={`step-${step.id}`} className={`${styles.step} ${open ? styles.open : ''}`}>
      <p className={styles.eyebrow}>
        Step {stepNumber} of {stepCount}
      </p>
      <h2 className={styles.heading}>
        <button
          type="button"
          id={headerId}
          className={styles.header}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => toggleStep(step.id)}
        >
          <Icon className={styles.icon} />
          <span className={styles.title}>{step.title}</span>
          <span className={styles.indicator}>
            {open ? (
              <span className={styles.count}>{selectedCount} selected</span>
            ) : (
              <span className="visually-hidden">{selectedCount} selected</span>
            )}
            <TriangleIcon direction={open ? 'up' : 'down'} className={styles.chevron} />
          </span>
        </button>
      </h2>

      {open && (
        <div id={panelId} role="region" aria-labelledby={headerId} className={styles.panel}>
          <ul className={styles.grid}>
            {step.products.map((product) => (
              <li key={product.id} className={styles.cell}>
                {isPlan(product) ? <PlanCard product={product} /> : <ProductCard product={product} />}
              </li>
            ))}
          </ul>
          <button type="button" className={styles.next} onClick={onNext}>
            {step.nextLabel}
          </button>
        </div>
      )}
    </section>
  );
}
