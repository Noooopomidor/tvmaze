import type { RootState } from '@/store/index';

export const selectFavoritesCount = (state: RootState) => state.favorites.count;

export const selectIsFavorite = (state: RootState, id: number) =>
  state.favorites.isFavoriteById[id];
