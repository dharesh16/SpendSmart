// Keeps the JWT + basic user info in localStorage so a page refresh doesn't log the user out.
const KEY = 'spendsmart_auth';

export const saveAuth = ({ token, userId, name, email }) =>
  localStorage.setItem(KEY, JSON.stringify({ token, userId, name, email }));

export const getAuth = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
};

export const getToken = () => getAuth()?.token || null;

export const isLoggedIn = () => Boolean(getToken());

export const clearAuth = () => localStorage.removeItem(KEY);
