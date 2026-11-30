import { request } from './request';
import type { LoginResponse, SessionResponse } from './types';

export const createSession = (email: string) =>
  request<LoginResponse>('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });

export const getSession = () => request<SessionResponse>('/auth/session');

export const deleteSession = () =>
  request<SessionResponse>('/auth/logout', { method: 'POST' });
