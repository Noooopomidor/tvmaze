import { setFavorite as setBackendFavorite } from '@/api';
import { getApiErrorCode } from '@/api/errors';
import type { FavoriteMutationResponse } from '@/api/types';
import { loadFavorites } from '@/app/tasks/loadFavorites';
import type { TaskResult } from '@/app/tasks/types';
import { getFavoritesState } from '@/app/tasks/utils';
import { favoritesStore } from '@/store/favorites';
import { searchStore } from '@/store/search';

export const setFavorite = async (
  id: number,
  isFavorite: boolean,
): Promise<TaskResult<FavoriteMutationResponse>> => {
  let result: FavoriteMutationResponse;

  try {
    result = await setBackendFavorite(id, isFavorite);

    favoritesStore.setState(
      getFavoritesState(favoritesStore.getState(), result),
    );
  } catch (error) {
    return { error: getApiErrorCode(error) };
  }

  if (searchStore.getState().mode === 'favorites') {
    await loadFavorites();
  }

  return { error: null, data: result };
};
