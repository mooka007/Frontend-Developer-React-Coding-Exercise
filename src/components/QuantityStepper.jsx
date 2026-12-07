import { MinusIcon, PlusIcon } from './Icons.jsx';
import styles from './QuantityStepper.module.css';

// `label` is used for the button aria-labels, e.g. "Decrease Wyze Cam v4, White".
export function QuantityStepper({ value, onChange, label, min = 0, max = 10, disabled = false, size = 'md' }) {
  const canDecrease = !disabled && value > min;
  const canIncrease = !disabled && value < max;

  return (
    <div className={`${styles.stepper} ${styles[size]}`} role="group" aria-label={`Quantity, ${label}`}>
      <button
        type="button"
        className={styles.button}
        onClick={() => onChange(value - 1)}
        disabled={!canDecrease}
        aria-label={`Decrease ${label}`}
      >
        <MinusIcon />
      </button>
      <output className={styles.value} aria-live="polite" aria-label={`${label} quantity`}>
        {value}
      </output>
      <button
        type="button"
        className={styles.button}
        onClick={() => onChange(value + 1)}
        disabled={!canIncrease}
        aria-label={`Increase ${label}`}
      >
        <PlusIcon />
      </button>
    </div>
  );
}
