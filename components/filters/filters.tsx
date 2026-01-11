'use client';

import { Product } from '@/model/product';
import SearchInput from './SearchInput';
import CategoryFilter from './CategoryFilter';
import FavoritesFilter from './FavoritesFilter';
import SortInput from './SortByFilter';

interface Props {
  products: Product[];
}

export default function Filters({ products }: Props) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
      <SearchInput />
      <CategoryFilter products={products} />
      <FavoritesFilter />
      <SortInput />
    </div>

  );
}
