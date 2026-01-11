'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleFavorite } from '@/store/slices/favoritesSlice';

interface Props {
  productId: number;
}

export default function FavoriteToggle({ productId }: Props) {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.favorites.favorites);

  const isFavorite = favorites.includes(productId);

  return (
    <button
        onClick={() => dispatch(toggleFavorite(productId))}
        className={`px-5 py-2 rounded-lg font-medium text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer ${
            isFavorite
            ? 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500'
            : 'bg-white text-gray-800 border border-gray-300 hover:bg-gray-100 focus:ring-indigo-500'
        }`}
        aria-pressed={isFavorite}
        aria-label="Toggle favorite"
        >
        {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
    </button>
  );
}
