import { useEffect } from 'react';
import { loadFavorites } from '@/app/tasks/loadFavorites';
import { loadShows } from '@/app/tasks/loadShows';
import { selectFavoritesCount } from '@/store/favorites/selectors';
import { useAppSelector } from '@/store/hooks';
import { selectIsActive, selectMode } from '@/store/search/selectors';
import { selectIsSignedIn } from '@/store/session/selectors';
import { loadFavoritesCount } from './tasks/loadFavoritesCount';

export const usePresenter = () => {
  const count = useAppSelector(selectFavoritesCount);
  const mode = useAppSelector(selectMode);
  const isActive = useAppSelector(selectIsActive);
  const isVisible = useAppSelector(selectIsSignedIn);

  const isSelected = mode === 'favorites';
  const load = isSelected ? loadShows : loadFavorites;

  useEffect(() => {
    if (!isVisible || isActive || count !== null) return;

    const controller = new AbortController();

    loadFavoritesCount(controller.signal);

    return () => controller.abort();
  }, [count, isActive, isVisible]);

  return {
    isVisible,
    isSelected,
    countLabel: count === null ? '…' : String(count),
    ariaLabel: isSelected ? 'Вернуться к поиску' : 'Открыть избранное',
    onClick: () => {
      load();
    },
  };
};
