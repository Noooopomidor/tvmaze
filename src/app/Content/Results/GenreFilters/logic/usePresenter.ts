import { useAppSelector } from '@/store/hooks';
import { selectGenres, selectSelectedGenre } from '@/store/search/selectors';
import { changeGenre } from './tasks/changeGenre';

export const usePresenter = () => {
  const genres = useAppSelector(selectGenres);
  const selectedGenre = useAppSelector(selectSelectedGenre);

  const options = [null, ...genres];

  return {
    options: options.map((genre) => ({
      id: genre ?? 'all',
      label: genre ?? 'Все жанры',
      isSelected: genre === selectedGenre,
      onClick: () => changeGenre(genre),
    })),
  };
};
