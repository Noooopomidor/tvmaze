import { abortPageRequests, getShowsPage } from '@/api';
import { getApiErrorCode, isAbortError } from '@/api/errors';
import { favoritesStore } from '@/store/favorites';
import { searchStore } from '@/store/search';
import type { PageLoadOptions, PageSelection, TaskResult } from './types';
import { getCatalogPage, getFavoritesState, preparePage } from './utils';

export const loadShows = async (
  changes: Partial<PageSelection> = {},
  options: PageLoadOptions = {},
): Promise<TaskResult> => {
  if (options.signal?.aborted) return { error: null, data: undefined };

  const searchPageState = preparePage(
    searchStore.getState(),
    'search',
    changes,
  );

  if (!searchPageState.query.trim()) {
    abortPageRequests();
    searchStore.setState(searchPageState);
    return { error: null, data: undefined };
  }

  const { query, selectedGenre, page } = searchPageState;

  searchStore.setState(searchPageState);

  try {
    const result = await getShowsPage(
      { query: query.trim(), genre: selectedGenre, page },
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
