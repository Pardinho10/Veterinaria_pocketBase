import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/';

const api = axios.create({
    baseURL: API_URL,
});

// Interceptor to add JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export const apiService = {
    // Auth
    login: (credentials) => api.post('token/', credentials),
    refresh: (token) => api.post('token/refresh/', { refresh: token }),

    // Duenos
    getDuenos: () => api.get('duenos/'),
    createDueno: (data) => api.post('duenos/', data),
    updateDueno: (id, data) => api.patch(`duenos/${id}/`, data),
    deleteDueno: (id) => api.delete(`duenos/${id}/`),

    // Animales
    getAnimales: (especie = '') => api.get(`animales/?especie=${especie}`),
    createAnimal: (data) => api.post('animales/', data),
    updateAnimal: (id, data) => api.patch(`animales/${id}/`, data),
    deleteAnimal: (id) => api.delete(`animales/${id}/`),

    // Veterinarios
    getVeterinarios: () => api.get('veterinarios/'),
    createVeterinario: (data) => api.post('veterinarios/', data),

    // Citas
    getCitas: () => api.get('citas/'),
    createCita: (data) => api.post('citas/', data),
    updateCita: (id, data) => api.patch(`citas/${id}/`, data),
    deleteCita: (id) => api.delete(`citas/${id}/`),
};

export default api;
