import { getFavoritesPage } from '@/api';
import { getApiErrorCode, isAbortError } from '@/api/errors';
import { favoritesStore } from '@/store/favorites';
import { searchStore } from '@/store/search';
import type { PageLoadOptions, PageSelection, TaskResult } from './types';
import { getCatalogPage, getFavoritesState, preparePage } from './utils';

export const loadFavorites = async (
  changes: Partial<PageSelection> = {},
  options: PageLoadOptions = {},
): Promise<TaskResult> => {
  if (options.signal?.aborted) return { error: null, data: undefined };

  const favoritesPageState = preparePage(
    searchStore.getState(),
    'favorites',
    changes,
  );
  const { selectedGenre, page } = favoritesPageState;

  searchStore.setState(favoritesPageState);

  try {
    const result = await getFavoritesPage(
      { genre: selectedGenre, page },
      options.signal,
    );

    favoritesStore.setState(
      getFavoritesState(favoritesStore.getState(), result),
    );

    searchStore.setState({
      ...searchStore.getState(),
      result: getCatalogPage(result),
      page: result.page,
      selectedGenre: result.selectedGenre,
      status: 'success',
      error: null,
    });

    return { error: null, data: undefined };
  } catch (error) {
    if (isAbortError(error) || options.signal?.aborted) {
      return { error: null, data: undefined };
    }

    const code = getApiErrorCode(error);

    searchStore.setError(code);

    return { error: code };
  }
};
