import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Exam API calls
export const examAPI = {
  // Get all exams
  getAllExams: async () => {
    const response = await api.get('/getExams');
    return response.data;
  },

  // Get single exam by ID
  getExamById: async (id) => {
    const response = await api.get(`/getExam/${id}`);
    return response.data;
  },

  // Add new exam
  addExam: async (examData) => {
    const response = await api.post('/addExam', examData);
    return response.data;
  },

  // Update exam
  updateExam: async (id, examData) => {
    const response = await api.put(`/updateExam/${id}`, examData);
    return response.data;
  },

  // Delete exam
  deleteExam: async (id) => {
    const response = await api.delete(`/deleteExam/${id}`);
    return response.data;
  },
};

// Auth API calls
export const authAPI = {
  // Register new user
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // Login user
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  // Verify token
  verify: async () => {
    const response = await api.get('/auth/verify');
    return response.data;
  },
};

export default api;

