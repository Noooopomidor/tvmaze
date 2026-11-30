import { deleteSession } from '@/api/auth';
import { getApiErrorCode } from '@/api/errors';
import type { TaskResult } from '@/app/tasks/types';
import { setSessionToken } from '@/lib/sessionToken';

export const logout = async (): Promise<TaskResult> => {
  try {
    await deleteSession();
    setSessionToken(null);

    return { error: null, data: undefined };
  } catch (error) {
    return { error: getApiErrorCode(error) };
  }
};
