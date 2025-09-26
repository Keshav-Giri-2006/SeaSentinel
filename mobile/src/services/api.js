import axios from 'axios';
import Constants from 'expo-constants';

function resolveBaseUrl() {
  const envUrl = process.env.EXPO_PUBLIC_API_URL;
  if (envUrl) return envUrl;

  const expoConfig = Constants?.expoConfig || {};
  const hostUri = expoConfig.hostUri || Constants?.manifest?.debuggerHost || Constants?.manifest?.hostUri;
  if (hostUri) {
    const host = hostUri.split(':')[0];
    return `http://${host}:8000`;
  }

  return 'http://localhost:8000';
}

const API_BASE_URL = resolveBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    // const token = AsyncStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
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
      // Handle unauthorized access
      // AsyncStorage.removeItem('authToken');
    }
    return Promise.reject(error);
  }
);

// Hazard API
export const hazardAPI = {
  getAll: () => api.get('/api/hazards'),
  getById: (id) => api.get(`/api/hazards/${id}`),
  create: (data) => api.post('/api/hazards', data),
  update: (id, data) => api.put(`/api/hazards/${id}`, data),
  delete: (id) => api.delete(`/api/hazards/${id}`),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/api/hazards/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

// Alert API
export const alertAPI = {
  sendSMS: (data) => api.post('/api/alerts/sms', data),
  triggerVoice: (data) => api.post('/api/alerts/voice', data),
  broadcast: (data) => api.post('/api/admin/broadcast', data),
  getHistory: () => api.get('/api/alerts'),
};

// Social Media API
export const socialAPI = {
  getFeed: () => api.get('/api/social-feed'),
  refreshFeed: () => api.post('/api/social-feed/refresh'),
};

// Helpline API
export const helplineAPI = {
  getStatus: (location) => api.get(`/api/helpline/status/${location}`),
  handleCall: (data) => api.post('/api/helpline/call', data),
};

// Admin API
export const adminAPI = {
  getDashboard: () => api.get('/api/admin/dashboard'),
};

// Weather API
export const weatherAPI = {
  getHazards: (latitude, longitude) => api.get(`/api/weather/hazards?latitude=${latitude}&longitude=${longitude}`),
  updateMap: () => api.get('/api/weather/update-map'),
};

export default api;
