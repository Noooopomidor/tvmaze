export type ApiErrorCode =
  | 'invalid-request'
  | 'unauthorized'
  | 'network'
  | 'rate-limit'
  | 'server';
export type ApiError = Error & { code: ApiErrorCode };

export const isAbortError = (error: unknown) =>
  error instanceof DOMException && error.name === 'AbortError';

export const createApiError = (code: ApiErrorCode): ApiError =>
  Object.assign(new Error(code), { name: 'ApiError', code });

export const getApiErrorCode = (error: unknown): ApiErrorCode =>
  error instanceof Error && error.name === 'ApiError'
    ? (error as ApiError).code
    : 'server';
