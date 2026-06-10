import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productAPI = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  getByCategory: (category) => api.get(`/products/category/${category}`),
  search: (term) => api.get('/products/search', { params: { term } }),
  getByPriceRange: (minPrice, maxPrice) => 
    api.get('/products/price-range', { params: { minPrice, maxPrice } }),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
};

export const userAPI = {
  register: (data) => api.post('/users/register', data),
  getById: (id) => api.get(`/users/${id}`),
  getByEmail: (email) => api.get(`/users/email/${email}`),
  update: (id, data) => api.put(`/users/${id}`, data),
};

export const cartAPI = {
  getCart: (userId) => api.get(`/cart/${userId}`),
  addItem: (userId, productId, quantity) => 
    api.post(`/cart/${userId}/add`, null, { params: { productId, quantity } }),
  removeItem: (userId, productId) => 
    api.delete(`/cart/${userId}/remove/${productId}`),
  updateQuantity: (userId, productId, quantity) => 
    api.put(`/cart/${userId}/update/${productId}`, null, { params: { quantity } }),
  clearCart: (userId) => api.delete(`/cart/${userId}/clear`),
};

export const orderAPI = {
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
  getByUserId: (userId) => api.get(`/orders/user/${userId}`),
  create: (userId, shippingAddress) => 
    api.post('/orders', null, { params: { userId, shippingAddress } }),
  updateStatus: (id, status) => 
    api.put(`/orders/${id}/status`, null, { params: { status } }),
  cancel: (id) => api.put(`/orders/${id}/cancel`),
};

export default api;
