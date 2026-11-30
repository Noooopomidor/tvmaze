import type { RootState } from '@/store';

export const selectEmail = (state: RootState) => state.session.email;

export const selectIsSignedIn = (state: RootState) =>
  selectEmail(state) !== null;
