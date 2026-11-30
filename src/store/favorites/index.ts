import { store } from '@/store';
import { favoritesCountSet, favoritesStateSet } from './slice';
import type { FavoritesState } from './types';

export const favoritesStore = {
  getState: () => store.getState().favorites,
  setState: (state: FavoritesState) => {
    store.dispatch(favoritesStateSet(state));
  },
  setCount: (count: number) => {
    store.dispatch(favoritesCountSet(count));
  },
};
