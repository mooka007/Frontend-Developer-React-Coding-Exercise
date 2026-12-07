import { useEffect, useRef, useState } from 'react';
import { formatCents, toCents } from '../lib/money.js';
import { useBundle } from '../state/BundleContext.jsx';
import { CheckoutDialog } from './CheckoutDialog.jsx';
import { GuaranteeBadge } from './GuaranteeBadge.jsx';
import { TruckIcon } from './Icons.jsx';
import { Price } from './Price.jsx';
import { ReviewLine } from './ReviewLine.jsx';
import styles from './ReviewPanel.module.css';

const SAVE_MESSAGES = {
  saved: 'Saved! Your system will be here when you come back.',
  error: "We couldn't save your system on this browser.",
};

export function ReviewPanel() {
  const { catalog, reviewGroups, totals, save } = useBundle();
  const [saveStatus, setSaveStatus] = useState('idle');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const statusTimer = useRef();

  useEffect(() => () => clearTimeout(statusTimer.current), []);

  const handleSave = () => {
    setSaveStatus(save() ? 'saved' : 'error');
    clearTimeout(statusTimer.current);
    statusTimer.current = setTimeout(() => setSaveStatus('idle'), 4000);
  };

  const isEmpty = reviewGroups.length === 0;
  const { shipping } = catalog;

  return (
    <aside id="review" className={styles.panel} aria-labelledby="review-title">
      <div className={styles.layout}>
        <div className={styles.summary}>
          <p className={styles.eyebrow}>Review</p>
          <h2 id="review-title" className={styles.title} tabIndex={-1}>
            Your security system
          </h2>
          <p className={styles.intro}>
            Review your personalized protection system designed to keep what matters most safe.
          </p>

          {isEmpty ? (
            <p className={styles.empty}>Your system is empty. Add a camera to get started.</p>
          ) : (
            reviewGroups.map((group) => (
              <section key={group.name} className={styles.group} aria-label={group.name}>
                <h3 className={styles.groupTitle}>{group.name}</h3>
                <ul className={styles.lines}>
                  {group.lines.map((line) => (
                    <ReviewLine key={line.key} line={line} />
                  ))}
                </ul>
              </section>
            ))
          )}

          <div className={styles.shipping}>
            <span className={styles.shippingIcon}>
              <TruckIcon />
            </span>
            <span className={styles.shippingLabel}>{shipping.label}</span>
            <Price
              className={styles.linePrice}
              tone="review"
              layout="auto"
              cents={toCents(shipping.price)}
              compareCents={toCents(shipping.compareAtPrice)}
            />
          </div>
        </div>

        <div className={styles.checkout}>
          <GuaranteeBadge className={styles.badge} />
          <div className={styles.returns}>
            <p className={styles.returnsTitle}>30-day hassle-free returns</p>
            <p className={styles.returnsBody}>
              If you&apos;re not totally in love with the product, we will refund you 100%.
            </p>
          </div>

          <div className={styles.totals}>
            <p className={styles.financing}>as low as {formatCents(totals.monthlyCents)}/mo</p>
            <p className={styles.total}>
              {totals.compareCents > totals.totalCents && (
                <s className={styles.totalCompare}>
                  <span className="visually-hidden">Was </span>
                  {formatCents(totals.compareCents)}
                </s>
              )}
              <span className={styles.totalCurrent}>
                <span className="visually-hidden">Total </span>
                {formatCents(totals.totalCents)}
              </span>
            </p>
          </div>

          <p className={styles.savings} aria-live="polite">
            {totals.savingsCents > 0 &&
              `Congrats! You’re saving ${formatCents(totals.savingsCents)} on your security bundle!`}
          </p>

          <button
            type="button"
            className={styles.checkoutButton}
            disabled={isEmpty}
            onClick={() => setCheckoutOpen(true)}
          >
            Checkout
          </button>

          <button type="button" className={styles.saveLink} onClick={handleSave}>
            Save my system for later
          </button>
          <p className={`${styles.saveStatus} ${styles[saveStatus] ?? ''}`} role="status">
            {SAVE_MESSAGES[saveStatus] ?? ''}
          </p>
        </div>
      </div>

      <CheckoutDialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </aside>
  );
}
