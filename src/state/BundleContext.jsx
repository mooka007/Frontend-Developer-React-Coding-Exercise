import { createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import { catalog } from '../lib/catalog.js';
import { createBundleReducer, createInitialState } from './bundleReducer.js';
import * as selectors from './selectors.js';
import { loadSystem, saveSystem } from './storage.js';

const BundleContext = createContext(null);
const reducer = createBundleReducer(catalog);

function init() {
  // A saved system wins over the design's seeded selection.
  return createInitialState(catalog, loadSystem() ?? catalog.initialSelection);
}

export function BundleProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, init);

  const setQuantity = useCallback(
    (productId, variantId, quantity) => dispatch({ type: 'setQuantity', productId, variantId, quantity }),
    [],
  );
  const selectVariant = useCallback(
    (productId, variantId) => dispatch({ type: 'selectVariant', productId, variantId }),
    [],
  );
  const toggleStep = useCallback((stepId) => dispatch({ type: 'toggleStep', stepId }), []);
  const openStep = useCallback((stepId) => dispatch({ type: 'openStep', stepId }), []);
  const save = useCallback(() => saveSystem(state), [state]);

  const value = useMemo(
    () => ({
      catalog,
      state,
      setQuantity,
      selectVariant,
      toggleStep,
      openStep,
      save,
      getQuantity: (productId, variantId) => selectors.getQuantity(catalog, state, productId, variantId),
      getActiveVariant: (productId) => selectors.getActiveVariant(catalog, state, productId),
      getSelectedCount: (stepId) => selectors.getSelectedCount(catalog, state, stepId),
      reviewGroups: selectors.getReviewGroups(catalog, state),
      totals: selectors.getTotals(catalog, state),
    }),
    [state, setQuantity, selectVariant, toggleStep, openStep, save],
  );

  return <BundleContext.Provider value={value}>{children}</BundleContext.Provider>;
}

export function useBundle() {
  const ctx = useContext(BundleContext);
  if (!ctx) throw new Error('useBundle must be used inside <BundleProvider>');
  return ctx;
}
