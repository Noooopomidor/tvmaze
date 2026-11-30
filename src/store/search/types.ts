import type { ApiErrorCode } from '@/api/errors';
import type { ApiShow, PageResponse } from '@/api/types';

export type Show = Omit<ApiShow, 'isFavorite'>;

export type CatalogPage = Omit<PageResponse, 'shows' | 'favoritesCount'> & {
  shows: Show[];
};

export type SearchMode = 'search' | 'favorites';
export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';
export type SearchErrorCode = ApiErrorCode;
export type SearchState = {
  mode: SearchMode;
  query: string;
  selectedGenre: string | null;
  page: number;
  status: SearchStatus;
  error: SearchErrorCode | null;
  result: CatalogPage | null;
};
export type SearchLocation = Pick<
  SearchState,
  'mode' | 'query' | 'selectedGenre' | 'page'
>;
