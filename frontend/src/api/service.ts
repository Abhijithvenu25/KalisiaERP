import api from './client';
import type { ServiceReport } from './types';

export const serviceApi = {
  create: (report: Omit<ServiceReport, 'name'>) =>
    api.post('/resource/HVAC Service Report', report),

  getAll: () => api.get('/resource/HVAC Service Report?fields=["*"]'),

  getByName: (name: string) =>
    api.get(`/resource/HVAC Service Report/${name}`),

  update: (name: string, report: Partial<ServiceReport>) =>
    api.put(`/resource/HVAC Service Report/${name}`, report),
};
