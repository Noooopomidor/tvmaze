import { createSession } from '@/api/auth';
import { getApiErrorCode } from '@/api/errors';
import type { TaskResult } from '@/app/tasks/types';
import { setSessionToken } from '@/lib/sessionToken';

export const login = async (email: string): Promise<TaskResult> => {
  try {
    const { token } = await createSession(email);
    setSessionToken(token);

    return { error: null, data: undefined };
  } catch (error) {
    return { error: getApiErrorCode(error) };
  }
};
