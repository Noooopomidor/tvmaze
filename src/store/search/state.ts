import type { SearchState } from './types';

export const initialSearchState: SearchState = {
  mode: 'search',
  query: '',
  selectedGenre: null,
  page: 1,
  status: 'idle',
  error: null,
  result: null,
};
