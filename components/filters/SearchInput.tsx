'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSearch } from '@/store/slices/filtersSlice';

export default function SearchInput() {
  const dispatch = useAppDispatch();
  const search = useAppSelector(state => state.filters.search);

  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={e => dispatch(setSearch(e.target.value))}
      className="h-11 w-full sm:w-64 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      aria-label="Search products"
    />
  );

}
