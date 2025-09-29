import axios from 'axios';
import * as mockAPI from './mockApi';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://seasentinel-backend.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Check if we should use mock API (for demo purposes)
const USE_MOCK_API = !process.env.REACT_APP_API_URL || API_BASE_URL.includes('your-backend-url');

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Hazard API
export const hazardAPI = {
  getAll: () => USE_MOCK_API ? mockAPI.mockHazardAPI.getAll() : api.get('/api/hazards'),
  getById: (id) => USE_MOCK_API ? mockAPI.mockHazardAPI.getById(id) : api.get(`/api/hazards/${id}`),
  create: (data) => USE_MOCK_API ? mockAPI.mockHazardAPI.create(data) : api.post('/api/hazards', data),
  update: (id, data) => USE_MOCK_API ? mockAPI.mockHazardAPI.update(id, data) : api.put(`/api/hazards/${id}`, data),
  delete: (id) => USE_MOCK_API ? mockAPI.mockHazardAPI.delete(id) : api.delete(`/api/hazards/${id}`),
  uploadImage: (file) => USE_MOCK_API ? mockAPI.mockHazardAPI.uploadImage(file) : (() => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/api/hazards/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  })(),
};

// Alert API
export const alertAPI = {
  sendSMS: (data) => USE_MOCK_API ? mockAPI.mockAlertAPI.sendSMS(data) : api.post('/api/alerts/sms', data),
  triggerVoice: (data) => USE_MOCK_API ? mockAPI.mockAlertAPI.triggerVoice(data) : api.post('/api/alerts/voice', data),
  broadcast: (data) => USE_MOCK_API ? mockAPI.mockAlertAPI.broadcast(data) : api.post('/api/admin/broadcast', data),
  getHistory: () => USE_MOCK_API ? mockAPI.mockAlertAPI.getHistory() : api.get('/api/alerts'),
};

// Social Media API
export const socialAPI = {
  getFeed: () => USE_MOCK_API ? mockAPI.mockSocialAPI.getFeed() : api.get('/api/social-feed'),
  refreshFeed: () => USE_MOCK_API ? mockAPI.mockSocialAPI.refreshFeed() : api.post('/api/social-feed/refresh'),
};

// Helpline API
export const helplineAPI = {
  getStatus: (location) => USE_MOCK_API ? mockAPI.mockHelplineAPI.getStatus(location) : api.get(`/api/helpline/status/${location}`),
  handleCall: (data) => USE_MOCK_API ? mockAPI.mockHelplineAPI.handleCall(data) : api.post('/api/helpline/call', data),
};

// Admin API
export const adminAPI = {
  getDashboard: () => USE_MOCK_API ? mockAPI.mockAdminAPI.getDashboard() : api.get('/api/admin/dashboard'),
};

// Weather API
export const weatherAPI = {
  getHazards: (latitude, longitude) => USE_MOCK_API ? mockAPI.mockWeatherAPI.getHazards(latitude, longitude) : api.get(`/api/weather/hazards?latitude=${latitude}&longitude=${longitude}`),
  updateMap: () => USE_MOCK_API ? mockAPI.mockWeatherAPI.updateMap() : api.get('/api/weather/update-map'),
};

export default api;
