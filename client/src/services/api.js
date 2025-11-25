import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const auth = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data)
};

export const decorators = {
  getAll: (params) => API.get('/decorators', { params }),
  getById: (id) => API.get(`/decorators/${id}`),
  update: (data) => API.put('/decorators/profile', data),
  verifyNID: (data) => API.post('/decorators/verify-nid', data)
};

export const services = {
  add: (data) => API.post('/services', data),
  get: (params) => API.get('/services', { params }),
  addPortfolio: (data) => API.post('/services/portfolio', data)
};

export const orders = {
  create: (data) => API.post('/orders', data),
  getUserOrders: () => API.get('/orders/user'),
  getDecoratorOrders: () => API.get('/orders/decorator'),
  updateStatus: (id, data) => API.put(`/orders/${id}`, data)
};

export const premium = {
  purchase: (data) => API.post('/premium/purchase', data),
  getStatus: () => API.get('/premium/status')
};

export const shop = {
  getItems: (params) => API.get('/shop/items', { params }),
  createOrder: (data) => API.post('/shop/orders', data),
  getOrders: () => API.get('/shop/orders')
};

export const categories = {
  getAll: () => API.get('/categories'),
  add: (data) => API.post('/categories', data)
};
