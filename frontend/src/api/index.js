import axios from 'axios';

const BASE_URL = 'http://localhost:8000';

const api = axios.create({ baseURL: BASE_URL });

// Rooms
export const uploadRoomPhoto = (file) => {
  const formData = new FormData();
  formData.append('image', file);
  return api.post('/api/rooms/', formData);
};

export const getRooms = () => api.get('/api/rooms/');
export const deleteRoom = (id) => api.delete(`/api/rooms/${id}/`);

// Furniture
export const getFurniture = (category = '') => {
  const params = category ? { category } : {};
  return api.get('/api/furniture/', { params });
};

export const uploadFurniture = (name, category, file) => {
  const formData = new FormData();
  formData.append('name', name);
  formData.append('category', category);
  formData.append('image', file);
  return api.post('/api/furniture/', formData);
};

export const deleteFurniture = (id) => api.delete(`/api/furniture/${id}/`);

export { BASE_URL };