'use client';

import { Provider } from 'react-redux';
import { store } from '@/store';
import { useEffect } from 'react';
import { setFavorites } from '@/store/slices/favoritesSlice';

const FAVORITES_KEY = 'favorites';

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  // Load favorites on client mount
  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) {
      store.dispatch(setFavorites(JSON.parse(stored)));
    }
  }, []);

  // Persist favorites on change
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      const { favorites } = store.getState().favorites;
      localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(favorites)
      );
    });

    return unsubscribe;
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
