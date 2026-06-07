import api from './client';

export const customerApi = {
  getAll: () => api.get('/resource/Customer?fields=["*"]'),

  getByName: (name: string) =>
    api.get(`/resource/Customer/${name}`),

  getCustomerGroups: () =>
    api.get('/resource/Customer Group?fields=["name", "customer_group_name"]&limit=100'),

  getTerritories: () =>
    api.get('/resource/Territory?fields=["name", "territory_name"]&limit=100'),
};