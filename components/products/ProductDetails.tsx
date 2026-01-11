'use client';

import Image from 'next/image';
import FavoriteToggle from './FavoriteToggle';
import { Product } from '@/model/product';

interface Props {
  product: Product;
}

export default function ProductDetails({ product }: Props) {
    return (
      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 shadow-lg transition-colors md:grid-cols-2 md:p-8">
        
        <div className="relative flex h-96 w-full items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800 overflow-hidden">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain"
            priority
            unoptimized
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-semibold text-gray-900 dark:text-gray-100">
              {product.title}
            </h1>

            <p className="mb-4 text-sm capitalize text-gray-500 dark:text-gray-400">
              {product.category}
            </p>

            <p className="mb-4 text-2xl font-bold text-gray-900 dark:text-gray-100">
              ${product.price}
            </p>

            <p className="mb-6 leading-relaxed text-gray-700 dark:text-gray-300">
              {product.description}
            </p>
          </div>

          <div>
            <FavoriteToggle productId={product.id} />
          </div>
        </div>
      </div>
    );
}
