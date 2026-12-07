import { useBundle } from '../state/BundleContext.jsx';
import { BuilderStep } from './BuilderStep.jsx';
import styles from './Builder.module.css';

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Moves the viewport and keyboard focus to an element once React has painted. */
function revealAndFocus(id, focusId = id) {
  requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    document.getElementById(focusId)?.focus({ preventScroll: true });
  });
}

export function Builder() {
  const { catalog, openStep } = useBundle();
  const { steps } = catalog;

  const goToNext = (index) => {
    const next = steps[index + 1];
    if (next) {
      openStep(next.id);
      revealAndFocus(`step-${next.id}`, `step-${next.id}-header`);
    } else {
      // Last step: hand the shopper over to the review panel.
      openStep(null);
      revealAndFocus('review', 'review-title');
    }
  };

  return (
    <div className={styles.builder}>
      {steps.map((step, index) => (
        <BuilderStep
          key={step.id}
          step={step}
          stepNumber={index + 1}
          stepCount={steps.length}
          onNext={() => goToNext(index)}
        />
      ))}
    </div>
  );
}
