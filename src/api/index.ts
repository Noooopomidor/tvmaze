import { request } from './request';
import type {
  FavoriteMutationResponse,
  FavoritesCountResponse,
  PageParams,
  PageResponse,
} from './types';

let activeController: AbortController | null = null;

export const abortPageRequests = () => {
  activeController?.abort();
  activeController = null;
};

const getPageRequestSignal = (parentSignal?: AbortSignal) => {
  parentSignal?.throwIfAborted();

  abortPageRequests();

  const controller = new AbortController();
  activeController = controller;

  return parentSignal
    ? AbortSignal.any([controller.signal, parentSignal])
    : controller.signal;
};

const pageQuery = (params: PageParams, withQuery: boolean) => {
  const query = new URLSearchParams();

  if (withQuery && params.query) query.set('q', params.query.trim());
  if (params.genre) query.set('genre', params.genre);
  if (params.page !== undefined) query.set('page', String(params.page));

  return query.toString();
};

export const getShowsPage = async (
  params: PageParams,
  parentSignal?: AbortSignal,
) => {
  const signal = getPageRequestSignal(parentSignal);

  try {
    return await request<PageResponse>(`/shows?${pageQuery(params, true)}`, {
      signal,
    });
  } finally {
    signal.throwIfAborted();
  }
};

export const getFavoritesPage = async (
  params: PageParams,
  parentSignal?: AbortSignal,
) => {
  const signal = getPageRequestSignal(parentSignal);

  try {
    return await request<PageResponse>(
      `/favorites?${pageQuery(params, false)}`,
      { signal },
    );
  } finally {
    signal.throwIfAborted();
  }
};

export const getFavoritesCount = async (signal: AbortSignal) => {
  signal.throwIfAborted();

  try {
    const { favoritesCount } = await request<FavoritesCountResponse>(
      '/favorites/count',
      {
        signal,
      },
    );

    return favoritesCount;
  } finally {
    signal.throwIfAborted();
  }
};

export const setFavorite = (
  id: number,
  isFavorite: boolean,
  signal?: AbortSignal,
) =>
  request<FavoriteMutationResponse>(`/favorites/${id}`, {
    method: isFavorite ? 'PUT' : 'DELETE',
    signal,
  });
