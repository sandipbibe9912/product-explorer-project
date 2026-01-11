'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/model/product';
import { useAppSelector } from '@/store/hooks';
import ProductCard from './ProductCard';
import Filters from '../filters/filters';
import { getProducts } from '@/lib/api/products';
import { ProductCardSkeleton } from '../Skeletons/ProductSkeleton';

export default function ProductGrid() {
  const { search, category, showFavoritesOnly, sortBy } = useAppSelector(
    state => state.filters
  );
  const favorites = useAppSelector(state => state.favorites.favorites);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [data] = await Promise.all([
        getProducts(),
        new Promise(resolve => setTimeout(resolve, 1500)), // 1.5 sec delay to see skeleton
      ]);
      setProducts(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  let filteredProducts = products.filter(product => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'all' || product.category === category;

    const matchesFavorites =
      !showFavoritesOnly || favorites.includes(product.id);

    return matchesSearch && matchesCategory && matchesFavorites;
  });

  if (sortBy === 'price-asc') {
    filteredProducts = filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts = filteredProducts.sort((a, b) => b.price - a.price);
  }

return (
    <>
      <Filters products={products} />

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 8 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))
          : filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
    </>

  );

}
