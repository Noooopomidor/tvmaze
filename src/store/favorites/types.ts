export type FavoritesState = {
  count: number | null;
  isFavoriteById: Record<number, boolean>;
};
