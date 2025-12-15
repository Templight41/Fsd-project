import axios from 'axios';

const API_URL = `${import.meta.env.VITE_BASE_URL}/api/todos`;

console.log(API_URL);
console.log(import.meta.env.VITE_BASE_URL);

export const getTodos = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createTodo = async (text) => {
  const response = await axios.post(API_URL, { text });
  return response.data;
};

export const updateTodo = async (id, updates) => {
  const response = await axios.patch(`${API_URL}/${id}`, updates);
  return response.data;
};

export const deleteTodo = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

