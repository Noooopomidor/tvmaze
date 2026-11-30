import type { ApiErrorCode } from '@/api/errors';
import type { SearchLocation } from '@/store/search/types';

export type TaskResult<T = undefined> =
  | { error: null; data: T }
  | { error: ApiErrorCode; data?: never };

export type PageSelection = Omit<SearchLocation, 'mode'>;

export type PageLoadOptions = {
  signal?: AbortSignal;
};
