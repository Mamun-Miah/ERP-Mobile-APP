import axios from 'axios';
import { useAppStore } from './store';

// Retrieve the base URL from environment variables, fallback to local Next.js server for dev
const baseURL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';

export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach authentication
api.interceptors.request.use(
  (config) => {
    const state = useAppStore.getState();
    // Use official standard Auth header flow
    if (state.isAuthenticated && state.currentUser) {
      config.headers.Authorization = `Bearer ${state.currentUser.id}`; // Will adapt based on backend's JWT requirement
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling global API errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Auto-logout when session expires or token is invalid
      useAppStore.getState().logout();
    }
    return Promise.reject(error);
  }
);
