import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FiltersState {
  search: string;
  category: string;
  showFavoritesOnly: boolean;
  sortBy: 'price-asc' | 'price-desc' | 'none';
}

const initialState: FiltersState = {
  search: '',
  category: 'all',
  showFavoritesOnly: false,
  sortBy: 'none',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setCategory(state, action: PayloadAction<string>) {
      state.category = action.payload;
    },
    toggleFavoritesOnly(state) {
      state.showFavoritesOnly = !state.showFavoritesOnly;
    },
    setSortBy(state, action: PayloadAction<FiltersState['sortBy']>) {
      state.sortBy = action.payload;
    },
  },
});

export const { setSearch, setCategory, toggleFavoritesOnly, setSortBy } =
  filtersSlice.actions;

export default filtersSlice.reducer;
