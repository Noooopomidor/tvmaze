import type { FavoriteMutationResponse, PageResponse } from '@/api/types';
import type { FavoritesState } from '@/store/favorites/types';
import type {
  CatalogPage,
  SearchMode,
  SearchState,
} from '@/store/search/types';
import type { PageSelection } from './types';

export const preparePage = (
  previous: SearchState,
  mode: SearchMode,
  changes: Partial<PageSelection>,
): SearchState => {
  const query = changes.query ?? previous.query;
  const queryChanged =
    mode === 'search' &&
    (previous.result
      ? previous.result.query !== query.trim()
      : changes.query !== undefined);
  const modeChanged = previous.mode !== mode;
  const contextChanged = modeChanged || queryChanged;
  const resetSelection =
    modeChanged || (queryChanged && changes.query !== undefined);
  const defaultGenre = resetSelection ? null : previous.selectedGenre;
  const selectedGenre =
    changes.selectedGenre === undefined ? defaultGenre : changes.selectedGenre;
  const genreChanged =
    previous.selectedGenre?.toLowerCase() !== selectedGenre?.toLowerCase();
  const page =
    changes.page ?? (resetSelection || genreChanged ? 1 : previous.page);
  const next = { ...previous, mode, query, selectedGenre, page };

  if (mode === 'search' && !query.trim()) {
    return {
      ...next,
      selectedGenre: null,
      page: 1,
      result: null,
      error: null,
      status: 'idle',
    };
  }

  return {
    ...next,
    status: 'loading',
    error: null,
    result: contextChanged ? null : previous.result,
  };
};

export const getFavoritesState = (
  current: FavoritesState,
  result: PageResponse | FavoriteMutationResponse,
): FavoritesState => {
  const isFavoriteById = { ...current.isFavoriteById };
  const shows = 'shows' in result ? result.shows : [result];

  for (const show of shows) isFavoriteById[show.id] = show.isFavorite;

  return {
    count: result.favoritesCount,
    isFavoriteById,
  };
};

export const getCatalogPage = ({
  favoritesCount: _favoritesCount,
  shows,
  ...page
}: PageResponse): CatalogPage => ({
  ...page,
  shows: shows.map(({ isFavorite: _isFavorite, ...show }) => show),
});
