import { loadFavorites } from '@/app/tasks/loadFavorites';
import { loadShows } from '@/app/tasks/loadShows';
import type { TaskResult } from '@/app/tasks/types';
import { searchStore } from '@/store/search';

export const goToPage = async (nextPage: number): Promise<TaskResult> => {
  const { mode, page: previousPage } = searchStore.getState();
  const load = mode === 'favorites' ? loadFavorites : loadShows;

  searchStore.setPage(nextPage);

  const result = await load();

  if (result.error) searchStore.setPage(previousPage);

  return result;
};
