import { getSession } from '@/api/auth';
import { getApiErrorCode } from '@/api/errors';
import { getSessionToken, setSessionToken } from '@/lib/sessionToken';
import { store } from '@/store';
import { sessionEmailSet } from '@/store/session/slice';
import type { TaskResult } from './types';

export const restoreSession = async (): Promise<TaskResult> => {
  try {
    if (!getSessionToken()) return { error: null, data: undefined };

    const { email } = await getSession();

    if (email === null) setSessionToken(null);

    store.dispatch(sessionEmailSet(email));

    return { error: null, data: undefined };
  } catch (error) {
    return { error: getApiErrorCode(error) };
  }
};
