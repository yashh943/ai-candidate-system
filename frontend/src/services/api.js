import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
});

export const candidateService = {
  getAll: () => api.get('/candidates'),
  create: (data) => api.post('/candidates', data),
  update: (id, data) => api.put(`/candidates/${id}`, data),
  delete: (id) => api.delete(`/candidates/${id}`),
  save: (id) => api.post(`/save/${id}`),
  getSaved: () => api.get('/saved'),
  match: (data) => api.post('/match', data),
};

export const aiService = {
  shortlist: (data) => api.post('/ai/shortlist', data),
  generateQuestions: (data) => api.post('/ai/questions', data),
};
