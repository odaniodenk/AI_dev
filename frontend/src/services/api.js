import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with common config
const apiClient = axios.create({
  baseURL: API,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API service functions
export const api = {
  // Hospital Info
  getHospitalInfo: () => apiClient.get('/hospital-info'),
  
  // Doctors
  getDoctors: (params = {}) => apiClient.get('/doctors', { params }),
  getDoctor: (id) => apiClient.get(`/doctors/${id}`),
  
  // Services
  getServices: () => apiClient.get('/services'),
  getServicesGrouped: () => apiClient.get('/services/grouped'),
  
  // Appointments
  getAppointments: (params = {}) => apiClient.get('/appointments', { params }),
  createAppointment: (data) => apiClient.post('/appointments', data),
  getAvailableSlots: (doctorId, date) => 
    apiClient.get(`/appointments/available-slots/${doctorId}`, { params: { appointment_date: date } }),
  
  // Beds
  getBeds: (params = {}) => apiClient.get('/beds', { params }),
  getBedAvailability: () => apiClient.get('/beds/availability'),
  
  // Dashboard
  getDashboardStats: () => apiClient.get('/dashboard/stats'),
};

export default api;