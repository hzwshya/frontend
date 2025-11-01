import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Interceptor untuk menambahkan token ke setiap request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor untuk handle error response
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs - sesuai dengan backend kamu
export const authAPI = {
  // Register - body: { fullName, email, company, job, country, password }
  register: (userData) => api.post('/auth/register', userData),
  
  // Login - body: { email, password }
  // Response: { message, token, user: { id, fullName, email, company, job, country } }
  login: (credentials) => api.post('/auth/login', credentials),
  
  // Forgot Password - body: { email }
  // Response: { success, message, data: { email, expiresIn } }
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  
  // Verify Reset Token - query: ?token=xxx
  // Response: { success, message, data: { email, fullName } }
  verifyResetToken: (token) => api.get(`/auth/verify-reset-token?token=${token}`),
  
  // Reset Password - body: { token, newPassword, confirmPassword }
  // Response: { success, message, data: { email } }
  resetPassword: (data) => api.post('/auth/reset-password', data),
  
  // Get Profile (authenticated)
  getProfile: () => api.get('/auth/profile'),
};

// Organization APIs
export const organizationAPI = {
  getAll: () => api.get('/organizations'),
  getById: (id) => api.get(`/organizations/${id}`),
  create: (data) => api.post('/organizations', data),
  update: (id, data) => api.put(`/organizations/${id}`, data),
  delete: (id) => api.delete(`/organizations/${id}`),
};

// Project APIs
export const projectAPI = {
  getAll: () => api.get('/projects'),
  getById: (id) => api.get(`/projects/${id}`),
  getPersonal: () => api.get('/projects/personal'),
  getByOrganization: (orgId) => api.get(`/projects/organization/${orgId}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
};

// Collaborator APIs
export const collaboratorAPI = {
  getAll: () => api.get('/collaborators'),
  invite: (data) => api.post('/collaborators/invite', data),
  remove: (id) => api.delete(`/collaborators/${id}`),
};

// Country APIs
export const countryAPI = {
  getAll: () => api.get('/countries'),
};

export default api;