import { createContext, useContext, useState, type ReactNode } from 'react';
import { RootStore } from './RootStore.ts';

const StoreContext = createContext<RootStore | null>(null);

// Wrap the app in this so every component can reach the stores.
export function StoreProvider({ children }: { children: ReactNode }) {
    const [rootStore] = useState(() => new RootStore());
    return <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>;
}

// Usage in a component: const { weatherStore } = useStores();
export function useStores(): RootStore {
    const store = useContext(StoreContext);
    if (!store) {
        throw new Error('useStores must be used inside <StoreProvider>');
    }
    return store;
}
