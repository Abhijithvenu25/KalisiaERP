import api from './client';
import type { AMCContract } from './types';

export const amcApi = {
  create: (contract: Omit<AMCContract, 'name'>) =>
    api.post('/resource/HVAC AMC Contract', contract),

  getAll: () => api.get('/resource/HVAC AMC Contract?fields=["*"]'),

  update: (name: string, contract: Partial<AMCContract>) =>
    api.put(`/resource/HVAC AMC Contract/${name}`, contract),

  getByAsset: (asset_name: string) =>
    api.get(`/resource/HVAC AMC Contract?filters=[["ac_asset","=","${asset_name}"]]&fields=["*"]`),
};
