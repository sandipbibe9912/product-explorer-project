import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FavoritesState {
  favorites: number[];
}

const initialState: FavoritesState = {
  favorites: [], // ✅ server-safe
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    setFavorites(state, action: PayloadAction<number[]>) {
      state.favorites = action.payload;
    },
    toggleFavorite(state, action: PayloadAction<number>) {
      if (state.favorites.includes(action.payload)) {
        state.favorites = state.favorites.filter(
          id => id !== action.payload
        );
      } else {
        state.favorites.push(action.payload);
      }
    },
  },
});

export const { toggleFavorite, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
