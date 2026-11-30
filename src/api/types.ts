export type ApiShow = {
  id: number;
  name: string;
  url: string;
  genres: string[];
  summary: string;
  image: string | null;
  year: string | null;
  rating: number | null;
  language: string | null;
  network: string | null;
  runtime: number | null;
  status: string;
  isFavorite: boolean;
};

export type LoginResponse = { token: string };

export type SessionResponse = { email: string | null };

export type PageParams = {
  query?: string;
  genre?: string | null;
  page?: number;
};

export type PageResponse = {
  query: string;
  shows: ApiShow[];
  genres: string[];
  selectedGenre: string | null;
  page: number;
  pageSize: number;
  totalPages: number;
  totalCount: number;
  totalResults: number;
  favoritesCount: number;
};

export type FavoritesCountResponse = {
  favoritesCount: number;
};

export type FavoriteMutationResponse = {
  id: number;
  isFavorite: boolean;
  changed: boolean;
  favoritesCount: number;
  show?: ApiShow;
};
