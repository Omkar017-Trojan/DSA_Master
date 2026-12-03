import api from './api';

export const conceptAPI = {
  getAll: () => api.get('/concepts'),
  getByTopic: (topic) => api.get(`/concepts/topic/${topic}`),
  getById: (id) => api.get(`/concepts/${id}`),
  submitQuiz: (id, answers) => api.post(`/concepts/${id}/quiz/submit`, { answers })
};
