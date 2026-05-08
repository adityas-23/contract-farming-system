import axios from 'axios';

// Base API config (proxy handles port)
const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor for token
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth
export const AuthService = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data)
};

// Products
export const ProductService = {
  getAll: () => API.get('/products'),
  create: (data) => API.post('/products', data)
};

// Contracts
export const ContractService = {
  getUserContracts: () => API.get('/contracts'),
  accept: (productId) => API.post(`/contracts/accept/${productId}`)
};

// Messages
export const MessageService = {
  getByContract: (contractId) => API.get(`/messages/${contractId}`)
};

export default API;

