'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSortBy } from '@/store/slices/filtersSlice';

export default function SortInput() {
  const dispatch = useAppDispatch();
  const sortBy = useAppSelector(state => state.filters.sortBy); 

  return (
    <select
      value={sortBy}
      onChange={e =>
        dispatch(
          setSortBy(e.target.value as 'none' | 'price-asc' | 'price-desc')
        )
      }
      className="h-11 w-full sm:w-48 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition cursor-pointer"
    >
      <option value="none">Sort by Price</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
    </select>
  );
}
