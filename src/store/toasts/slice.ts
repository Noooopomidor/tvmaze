import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { initialToastState } from './state';
import type { ToastMessage } from './types';

const toastsSlice = createSlice({
  name: 'toasts',
  initialState: initialToastState,
  reducers: {
    toastAdded: (state, action: PayloadAction<ToastMessage>) => {
      state.items.push(action.payload);
    },
    toastRemoved: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((toast) => toast.id !== action.payload);
    },
  },
});

export const { toastAdded, toastRemoved } = toastsSlice.actions;
export const toastReducer = toastsSlice.reducer;
