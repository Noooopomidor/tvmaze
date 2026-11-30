import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { initialSessionState } from './state';
import type { SessionState } from './types';

const sessionSlice = createSlice({
  name: 'session',
  initialState: initialSessionState,
  reducers: {
    sessionEmailSet: (state, action: PayloadAction<SessionState['email']>) => {
      state.email = action.payload;
    },
  },
});

export const { sessionEmailSet } = sessionSlice.actions;
export const sessionReducer = sessionSlice.reducer;
