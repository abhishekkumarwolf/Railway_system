import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Rakes API
export const rakesAPI = {
  getAll: () => api.get('/rakes/'),
  create: (data) => api.post('/rakes/', data),
  updateStatus: (rakeId, status) => api.put(`/rakes/${rakeId}`, { status }),
};

// Trains API
export const trainsAPI = {
  getAll: () => api.get('/trains/'),
  create: (data) => api.post('/trains/', data),
};

// Stations API
export const stationsAPI = {
  getAll: () => api.get('/stations/'),
  create: (data) => api.post('/stations/', data),
  getRoute: (source, destination) => api.get(`/stations/route/${source}/${destination}`),
};

// Allocation API
export const allocationAPI = {
  allocate: (trainId) => api.post(`/allocation/${trainId}`),
};

// Simulation API
export const simulationAPI = {
  run: (data) => api.post('/simulation/', data),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};

// AI API
export const aiAPI = {
  optimize: (data) => api.post('/ai/optimize', data),
};

export default api;
