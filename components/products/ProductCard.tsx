'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/model/product';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleFavorite } from '@/store/slices/favoritesSlice';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.favorites.favorites);
  const isFavorite = favorites.includes(product.id);

 return (
      <div className="relative flex flex-col rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 shadow-sm transition-all hover:border-gray-300 hover:shadow-lg dark:hover:border-gray-600">
        
        <button
          onClick={() => dispatch(toggleFavorite(product.id))}
          aria-label="Toggle Favorite"
          className={`absolute right-3 top-3 z-10 text-2xl transition-colors ${
            isFavorite
              ? 'text-red-600'
              : 'text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-500'
          }`}
        >
          {isFavorite ? '♥' : '♡'}
        </button>

        <Link href={`/products/${product.id}`} className="rounded-md">
          <Image
            src={product.image}
            alt={product.title}
            width={300}
            height={300}
            className="h-52 w-full object-contain transition-transform duration-300 hover:scale-105"
            unoptimized
          />
        </Link>

        <h3 className="mt-4 line-clamp-2 text-lg font-medium text-gray-900 dark:text-gray-100">
          {product.title}
        </h3>

        <p className="text-sm capitalize text-gray-500 dark:text-gray-400">
          {product.category}
        </p>

        <div className="mt-2">
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
            ${product.price}
          </span>
        </div>
      </div>
    );
}
