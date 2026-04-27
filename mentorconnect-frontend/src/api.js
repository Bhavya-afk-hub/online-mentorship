import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to every request if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth endpoints
export const authAPI = {
  login: (email, password) => api.post('/api/auth/login', { email, password }),
  signup: (userData) => api.post('/api/auth/signup', userData),
  logout: () => {
    localStorage.removeItem('token');
    return Promise.resolve();
  },
};

// User endpoints
export const userAPI = {
  getProfile: () => api.get('/api/users/profile'),
  updateProfile: (userData) => api.put('/api/users/profile', userData),
};

// Mentor endpoints
export const mentorAPI = {
  getAllMentors: () => api.get('/api/mentors'),
  getMentorById: (id) => api.get(`/api/mentors/${id}`),
  searchMentors: (query) => api.get('/api/mentors/search', { params: { q: query } }),
};

// Session endpoints
export const sessionAPI = {
  bookSession: (sessionData) => api.post('/api/sessions', sessionData),
  getUserSessions: () => api.get('/api/sessions/user'),
  getCancelSession: (sessionId) => api.delete(`/api/sessions/${sessionId}`),
};

// Progress endpoints
export const progressAPI = {
  getProgress: () => api.get('/api/progress'),
  updateProgress: (progressData) => api.put('/api/progress', progressData),
};

export default api;
