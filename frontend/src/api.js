import axios from 'axios';
import { getToken, clearAuth } from './auth';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
});

// Attach "Authorization: Bearer <token>" to every request
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Token expired / invalid -> clear it and go back to the login page.
// (Login/register endpoints also return 401/409 for bad input, so they are left alone.)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthCall = (error.config?.url || '').startsWith('/auth/');
    if (error.response?.status === 401 && !isAuthCall) {
      clearAuth();
      window.location.assign('/');
    }
    return Promise.reject(error);
  }
);

// Turns any axios error into a message that's safe to show to the user
export const errorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  const data = error?.response?.data;
  if (data?.errors && Object.keys(data.errors).length > 0) {
    return Object.values(data.errors).join(', ');
  }
  if (data?.message) return data.message;
  if (error?.request && !error?.response) return 'Cannot reach the server. Is the backend running?';
  return fallback;
};

export default api;
