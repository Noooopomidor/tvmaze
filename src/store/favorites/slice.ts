import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { initialFavoritesState } from './state';
import type { FavoritesState } from './types';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: initialFavoritesState,
  reducers: {
    favoritesStateSet: (_state, action: PayloadAction<FavoritesState>) =>
      action.payload,
    favoritesCountSet: (state, action: PayloadAction<number>) => {
      state.count = action.payload;
    },
  },
});

export const { favoritesCountSet, favoritesStateSet } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;
