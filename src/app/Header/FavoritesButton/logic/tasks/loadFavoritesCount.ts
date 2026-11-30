import { getFavoritesCount } from '@/api';
import { getApiErrorCode, isAbortError } from '@/api/errors';
import type { TaskResult } from '@/app/tasks/types';
import { favoritesStore } from '@/store/favorites';

export const loadFavoritesCount = async (
  signal: AbortSignal,
): Promise<TaskResult> => {
  if (signal.aborted) return { error: null, data: undefined };

  try {
    const count = await getFavoritesCount(signal);

    favoritesStore.setCount(count);

    return { error: null, data: undefined };
  } catch (error) {
    if (isAbortError(error) || signal.aborted) {
      return { error: null, data: undefined };
    }

    return { error: getApiErrorCode(error) };
  }
};
