import { Builder } from './components/Builder.jsx';
import { ReviewPanel } from './components/ReviewPanel.jsx';
import { BundleProvider } from './state/BundleContext.jsx';
import styles from './App.module.css';

export default function App() {
  return (
    <BundleProvider>
      <main className={styles.page}>
        <h1 className={styles.pageTitle}>Let&rsquo;s get started!</h1>
        <Builder />
        <ReviewPanel />
      </main>
    </BundleProvider>
  );
}
