import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://attendence-tracker-2hfk.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      // Could redirect to login here, or handle in components
    }
    return Promise.reject(error);
  }
);

export default api;
