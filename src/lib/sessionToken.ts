const key = 'showroom-session-token';

export const getSessionToken = () => {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
};

export const setSessionToken = (token: string | null) => {
  if (token === null) {
    sessionStorage.removeItem(key);
    return;
  }

  sessionStorage.setItem(key, token);
};
