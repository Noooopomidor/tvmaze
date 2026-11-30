import { store } from '@/store';
import { searchPageSet, searchStateSet, searchStatusSet } from './slice';
import type { SearchErrorCode, SearchState } from './types';

export const searchStore = {
  getState: () => store.getState().search,
  setState: (state: SearchState) => {
    store.dispatch(searchStateSet(state));
  },
  setPage: (page: number) => {
    store.dispatch(searchPageSet(page));
  },
  setError: (error: SearchErrorCode) => {
    store.dispatch(searchStatusSet({ status: 'error', error }));
  },
};
