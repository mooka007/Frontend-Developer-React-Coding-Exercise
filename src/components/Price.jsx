import { formatCents } from '../lib/money.js';
import styles from './Price.module.css';

// tone: "card" | "review", layout: "stack" | "inline"
export function Price({ cents, compareCents, suffix = '', tone = 'card', layout = 'inline', className = '' }) {
  const hasCompare = compareCents != null && compareCents > cents;
  const display = cents === 0 && hasCompare ? 'FREE' : `${formatCents(cents)}${suffix}`;

  return (
    <span className={`${styles.price} ${styles[tone]} ${styles[layout] ?? ''} ${className}`}>
      {hasCompare && (
        <s className={styles.compare}>
          <span className="visually-hidden">Was </span>
          {formatCents(compareCents)}
          {suffix}
        </s>
      )}
      <span className={styles.current}>
        {hasCompare && <span className="visually-hidden">Now </span>}
        {display}
      </span>
    </span>
  );
}
