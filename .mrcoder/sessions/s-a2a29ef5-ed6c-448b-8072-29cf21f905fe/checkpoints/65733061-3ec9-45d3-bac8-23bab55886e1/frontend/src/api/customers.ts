import api from './client';

export const customerApi = {
  getAll: () => api.get('/resource/Customer?fields=["*"]'),

  getByName: (name: string) =>
    api.get(`/resource/Customer/${name}`),
};