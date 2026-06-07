import api from './client';
import type { Asset } from './types';

export const assetApi = {
  create: (asset: Omit<Asset, 'name'>) =>
    api.post('/resource/HVAC AC Asset', asset),

  getAll: () => api.get('/resource/HVAC AC Asset?fields=["*"]'),

  getByName: (name: string) =>
    api.get(`/resource/HVAC AC Asset/${name}`),

  update: (name: string, asset: Partial<Asset>) =>
    api.put(`/resource/HVAC AC Asset/${name}`, asset),

  delete: (name: string) =>
    api.delete(`/resource/HVAC AC Asset/${name}`),
};
