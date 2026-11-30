import { nanoid } from '@reduxjs/toolkit';
import { useState } from 'react';
import type { FavoriteToggleProps } from '@/app/Content/Results/ShowCard/FavoriteToggle/types';
import { tw } from '@/app/ui-kit/tw';
import { selectIsFavorite } from '@/store/favorites/selectors';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectIsSignedIn } from '@/store/session/selectors';
import { toastAdded } from '@/store/toasts/slice';
import { getErrorMessage, getSuccessMessage } from './copy';
import { setFavorite } from './tasks/setFavorite';

const baseClasses = tw(
  'h-11 w-11 min-h-11! rounded-full p-1! text-2xl! leading-none! font-semibold! shadow-lg backdrop-blur-sm',
);
const selectedClasses = tw(
  'border-fuchsia-300! bg-fuchsia-600! text-white! shadow-fuchsia-500/40 hover:bg-fuchsia-700!',
);
const unselectedClasses = tw(
  'border-cyan-300/50! bg-slate-950/90! text-cyan-200! shadow-cyan-500/20 hover:bg-cyan-950! hover:text-white!',
);

export const usePresenter = (props: FavoriteToggleProps) => {
  const dispatch = useAppDispatch();
  const isVisible = useAppSelector(selectIsSignedIn);
  const isFavorite = useAppSelector((state) =>
    selectIsFavorite(state, props.showId),
  );
  const [isLoading, setIsLoading] = useState(false);

  const onToggle = async () => {
    if (!isVisible || isLoading) return;

    setIsLoading(true);

    try {
      const response = await setFavorite(props.showId, !isFavorite);

      if (response.error !== null) {
        dispatch(
          toastAdded({
            id: nanoid(),
            kind: 'error',
            message: getErrorMessage(response.error),
          }),
        );

        return;
      }

      const result = response.data;

      dispatch(
        toastAdded({
          id: nanoid(),
          kind: 'success',
          message: getSuccessMessage(
            result.show?.name ?? props.showName,
            result.isFavorite,
            result.changed,
          ),
        }),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const actionLabel = isFavorite
    ? 'Удалить из избранного'
    : 'Добавить в избранное';
  const symbol = isFavorite ? '★' : '☆';

  return {
    isVisible,
    isFavorite,
    isLoading,
    onToggle,
    ariaLabel: `${actionLabel}: «${props.showName}»`,
    symbol,
    className: tw(
      baseClasses,
      isFavorite ? selectedClasses : unselectedClasses,
    ),
  };
};
