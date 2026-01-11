'use client';

import Link from 'next/link';
import { useAppSelector } from '@/store/hooks';
import { useEffect, useState } from 'react';
import ThemeToggle from '../parts/ThemeToggle';

export default function Header() {
  const favorites = useAppSelector(state => state.favorites.favorites);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const favoritesCount = favorites.length;

 return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white"
          >
            Product Explorer
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/cart"
              aria-label="Cart"
              className="relative text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
            >
              <span className="text-2xl">🛒</span>

              {mounted && favoritesCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                  {favoritesCount}
                </span>
              )}
            </Link>

            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
