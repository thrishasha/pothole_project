import axios from 'axios';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API Functions
export const fetchDashboardStats = () => api.get('/dashboard/stats');
export const fetchDetections = (params) => api.get('/detections', { params });
export const fetchPotholes = (params) => api.get('/potholes', { params });
export const fetchMapData = (bounds) => api.get('/map-data', { params: bounds });
export const fetchAnalytics = (params) => api.get('/analytics', { params });
export const reportPothole = (data) => api.post('/potholes', data);
export const updatePotholeStatus = (id, status) => api.put(`/potholes/${id}`, { status });
export const fetchNotifications = () => api.get('/notifications');

export default api;