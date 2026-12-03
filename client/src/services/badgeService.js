import api from './api';

export const badgeAPI = {
  getAll: () => api.get('/badges'),
  getMy: () => api.get('/badges/me')
};
