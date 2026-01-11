'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleFavoritesOnly } from '@/store/slices/filtersSlice';

export default function FavoritesFilter() {
  const dispatch = useAppDispatch();
  const showFavoritesOnly = useAppSelector(
    state => state.filters.showFavoritesOnly
  );

  return (
    <button
      onClick={() => dispatch(toggleFavoritesOnly())}
      aria-pressed={showFavoritesOnly}
      aria-label="Show favorites only"
      className={`h-11 w-full sm:w-auto rounded-lg border px-4 font-medium text-left transition ${
        showFavoritesOnly
          ? 'bg-gray-900 text-white border-gray-900 dark:bg-gray-100 dark:text-gray-900 dark:border-gray-100'
          : 'bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'
      }`}
    >
      Favorites
    </button>

  );
}
