import { useEffect, useRef } from 'react';
import { formatCents } from '../lib/money.js';
import { useBundle } from '../state/BundleContext.jsx';
import styles from './CheckoutDialog.module.css';

/** Checkout has nowhere to go in this prototype, so it confirms the order summary. */
export function CheckoutDialog({ open, onClose }) {
  const ref = useRef(null);
  const { reviewGroups, totals } = useBundle();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const itemCount = reviewGroups
    .flatMap((g) => g.lines)
    .filter((line) => !line.isPlan)
    .reduce((sum, line) => sum + line.quantity, 0);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="checkout-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={styles.content}>
        <h2 id="checkout-title" className={styles.title}>
          Your system is ready
        </h2>
        <p className={styles.body}>
          {itemCount} {itemCount === 1 ? 'device' : 'devices'} · {formatCents(totals.totalCents)} today
          {totals.savingsCents > 0 && <> · you save {formatCents(totals.savingsCents)}</>}
        </p>
        <p className={styles.note}>This is a prototype, so checkout ends here.</p>
        <button type="button" className={styles.close} onClick={onClose} autoFocus>
          Back to my system
        </button>
      </div>
    </dialog>
  );
}
