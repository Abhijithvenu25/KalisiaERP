import axios from 'axios';

const API_URL = import.meta.env.VITE_ERP_API_URL || 'http://localhost:8080/api';

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (r) => r,
  async (err) => {
    const original = err.config;
    if (!original || !err.response || original._retry) return Promise.reject(err);
    if (err.response.status !== 403 && err.response.status !== 401) return Promise.reject(err);
    original._retry = true;
    try {
      await api.post('/method/login', {
        usr: localStorage.getItem('erp_username'),
        pwd: localStorage.getItem('erp_password'),
      });
      return api(original);
    } catch {
      return Promise.reject(err);
    }
  }
);

export default api;
