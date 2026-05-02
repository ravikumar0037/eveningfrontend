import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/auth';

export const register = async (user) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/register`, user);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const login = async (user) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, user);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};