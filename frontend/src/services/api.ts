import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;

// Traffic Analysis API
export const trafficAPI = {
  analyze: (data: any) => api.post('/traffic/analyze', data),
  analyzePattern: (data: any) => api.post('/traffic/analyze-pattern', data),
  optimize: (data: any) => api.post('/traffic/optimize', data),
};

// Products API
export const productsAPI = {
  getAll: () => api.get('/products'),
  getById: (id: string) => api.get(`/products/${id}`),
  search: (criteria: any) => api.post('/products/search', criteria),
  compare: (productIds: string[]) => api.post('/products/compare', { productIds }),
};

// Compliance API
export const complianceAPI = {
  checkADA: (design: any) => api.post('/compliance/ada', design),
  checkSafety: (design: any) => api.post('/compliance/safety', design),
  checkAll: (design: any) => api.post('/compliance/check', design),
};

// Designs API
export const designsAPI = {
  getAll: () => api.get('/designs'),
  getById: (id: string) => api.get(`/designs/${id}`),
  create: (design: any) => api.post('/designs', design),
  update: (id: string, design: any) => api.put(`/designs/${id}`, design),
  delete: (id: string) => api.delete(`/designs/${id}`),
};

// Reports API
export const reportsAPI = {
  generateDesign: (design: any) => api.post('/reports/design', design, { responseType: 'blob' }),
  generatePlan: (data: any) => api.post('/reports/drawing/plan', data, { responseType: 'blob' }),
  generateSection: (data: any) => api.post('/reports/drawing/section', data, { responseType: 'blob' }),
  generatePlanSVG: (data: any) => api.post('/reports/drawing/plan/svg', data),
};

// BIM API
export const bimAPI = {
  export: (design: any) => api.post('/bim/export', design, { responseType: 'blob' }),
  getMetadata: (design: any) => api.post('/bim/metadata', design),
};


