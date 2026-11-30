import { getSessionToken } from '@/lib/sessionToken';
import { createApiError } from './errors';

const API_URL = (import.meta.env?.VITE_API_BASE_URL || '/api').replace(
  /\/+$/,
  '',
);

export const request = async <T>(
  path: string,
  init?: RequestInit,
): Promise<T> => {
  let response: Response;

  try {
    const headers = new Headers(init?.headers);
    const token = getSessionToken();

    if (token) headers.set('Authorization', `Bearer ${token}`);

    response = await fetch(`${API_URL}${path}`, { ...init, headers });
  } catch (error) {
    if (init?.signal?.aborted) throw error;

    throw createApiError('network');
  }

  if (response.status === 400) throw createApiError('invalid-request');
  if (response.status === 401) throw createApiError('unauthorized');
  if (response.status === 429) throw createApiError('rate-limit');
  if (!response.ok) throw createApiError('server');

  if (response.status === 204) return undefined as T;

  return response.json() as Promise<T>;
};
