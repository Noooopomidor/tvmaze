import { loadFavorites } from '@/app/tasks/loadFavorites';
import { loadShows } from '@/app/tasks/loadShows';
import type { TaskResult } from '@/app/tasks/types';
import { searchStore } from '@/store/search';

export const changeGenre = async (
  genre: string | null,
): Promise<TaskResult> => {
  const previous = searchStore.getState();
  const selectedGenre = genre === previous.selectedGenre ? null : genre;
  const genreChanged =
    selectedGenre?.toLowerCase() !== previous.selectedGenre?.toLowerCase();
  const page = genreChanged ? 1 : previous.page;
  const load = previous.mode === 'favorites' ? loadFavorites : loadShows;

  searchStore.setState({ ...previous, selectedGenre, page });

  const result = await load();

  if (result.error) {
    searchStore.setState({
      ...searchStore.getState(),
      selectedGenre: previous.selectedGenre,
      page: previous.page,
    });
  }

  return result;
};
