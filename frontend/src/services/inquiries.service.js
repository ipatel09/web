import api from './api';

export const inquiriesService = {
  create: async (inquiry) => {
    const { data } = await api.post('/inquiries', inquiry);
    return data.data;
  },
  getAll: async () => {
    const { data } = await api.get('/admin/inquiries');
    return data.data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/admin/inquiries/${id}`);
    return data.data;
  },
  updateStatus: async (id, status) => {
    const { data } = await api.patch(`/admin/inquiries/${id}/status`, { status });
    return data.data;
  },
  updateNotes: async (id, notes) => {
    const { data } = await api.patch(`/admin/inquiries/${id}/notes`, { notes });
    return data.data;
  },
};
