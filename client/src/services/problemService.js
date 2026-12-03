import api from './api';

export const problemAPI = {
  getAll: (params) => api.get('/problems', { params }),
  getDaily: () => api.get('/problems/daily'),
  getBySlug: (slug) => api.get(`/problems/${slug}`)
};

export const dailyChallengeAPI = {
  getTodays: () => api.get('/daily/today'),
  getHistory: () => api.get('/daily/history'),
  markSolved: (timeTaken) => api.put('/daily/today/solve', { timeTaken })
};
