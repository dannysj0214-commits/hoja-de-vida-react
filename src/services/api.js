import axios from 'axios';

const API_URL = 'http://localhost:3001/api/experiencias';

export const getExperiencias = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createExperiencia = async (experiencia) => {
  const response = await axios.post(API_URL, experiencia);
  return response.data;
};

export const updateExperiencia = async (id, experiencia) => {
  const response = await axios.put(`${API_URL}/${id}`, experiencia);
  return response.data;
};

export const deleteExperiencia = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};