import api from './api';

export const productsService = {
  getPublic: async (params) => {
    const { data } = await api.get('/products', { params });
    return data.data;
  },
  getBySlug: async (slug) => {
    const { data } = await api.get(`/products/${slug}`);
    return data.data;
  },
  getFeatured: async () => {
    const { data } = await api.get('/products/featured');
    return data.data;
  },
  getAll: async () => {
    const { data } = await api.get('/admin/products');
    return data.data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/admin/products/${id}`);
    return data.data;
  },
  create: async (product) => {
    const { data } = await api.post('/admin/products', product);
    return data.data;
  },
  update: async (id, product) => {
    const { data } = await api.put(`/admin/products/${id}`, product);
    return data.data;
  },
  remove: async (id) => {
    await api.delete(`/admin/products/${id}`);
  },
};
