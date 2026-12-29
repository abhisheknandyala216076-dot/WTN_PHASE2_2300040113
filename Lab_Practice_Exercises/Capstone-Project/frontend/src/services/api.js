import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor: attach JWT Bearer token from sessionStorage
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('capstone_jwt');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401 by clearing session and redirecting to /login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const requestUrl = error.config?.url || '';
      const isAuthEndpoint = requestUrl.includes('/api/auth/login') || requestUrl.includes('/api/auth/register');
      if (!isAuthEndpoint) {
        sessionStorage.removeItem('capstone_jwt');
        sessionStorage.removeItem('capstone_user');
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export const extractErrorMessage = (error, fallback = 'Request failed. Please try again.') => {
  if (error.response?.data?.validationErrors) {
    const details = Object.entries(error.response.data.validationErrors)
      .map(([field, msg]) => `${field}: ${msg}`)
      .join(' | ');
    if (details) return details;
  }
  return error.response?.data?.message || error.message || fallback;
};

export default api;
