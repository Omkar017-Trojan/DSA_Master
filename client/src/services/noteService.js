import api from './api';

export const notesAPI = {
  getAll: () => api.get('/notes'),
  getByProblem: (problemId) => api.get(`/notes/problem/${problemId}`),
  save: (problemId, content, tags) => api.post('/notes', { problemId, content, tags }),
  delete: (id) => api.delete(`/notes/${id}`)
};
