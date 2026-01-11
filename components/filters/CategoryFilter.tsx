'use client';

import { Product } from '@/model/product';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCategory } from '@/store/slices/filtersSlice';

interface Props {
  products: Product[];
}

export default function CategoryFilter({ products }: Props) {
  const dispatch = useAppDispatch();
  const category = useAppSelector(state => state.filters.category);

  const categories = Array.from(
    new Set(products.map(product => product.category))
  );

  return (
    <select
      value={category}
      onChange={e => dispatch(setCategory(e.target.value))}
      className="h-11 w-full sm:w-56 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      aria-label="Filter by category"
    >
      <option value="all">All Categories</option>
      {categories.map(cat => (
        <option key={cat} value={cat}>
          {cat.charAt(0).toUpperCase() + cat.slice(1)}
        </option>
      ))}
    </select>
  );

}
