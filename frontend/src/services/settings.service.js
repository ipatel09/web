import api from './api';

export const settingsService = {
  getPublic: async () => {
    const { data } = await api.get('/settings/public');
    return data.data;
  },
  getLegal: async () => {
    const { data } = await api.get('/settings/legal');
    return data.data;
  },
  getAll: async () => {
    const { data } = await api.get('/admin/settings');
    return data.data;
  },
  update: async (settings) => {
    const { data } = await api.put('/admin/settings', settings);
    return data.data;
  },
};
