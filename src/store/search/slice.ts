import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { initialSearchState } from './state';
import type { SearchState } from './types';

const searchSlice = createSlice({
  name: 'search',
  initialState: initialSearchState,
  reducers: {
    searchQuerySet: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    searchPageSet: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    searchStateSet: (_state, action: PayloadAction<SearchState>) =>
      action.payload,
    searchStatusSet: (
      state,
      action: PayloadAction<Pick<SearchState, 'status' | 'error'>>,
    ) => {
      state.status = action.payload.status;
      state.error = action.payload.error;
    },
  },
});

export const {
  searchQuerySet,
  searchPageSet,
  searchStateSet,
  searchStatusSet,
} = searchSlice.actions;
export const searchReducer = searchSlice.reducer;
