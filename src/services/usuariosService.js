import axios from 'axios';

const API_URL = 'https://dummyjson.com/users';

export const usuariosService = {
  // Obtener todos los usuarios
  async obtenerUsuarios(limite = 0) {
    try {
      const url = limite > 0 ? `${API_URL}?limit=${limite}` : API_URL;
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error('Error obteniendo usuarios:', error);
      throw error;
    }
  },

  // Obtener un usuario por ID
  async obtenerUsuarioPorId(id) {
    try {
      const response = await axios.get(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error obteniendo usuario:', error);
      throw error;
    }
  },

  // Buscar usuarios
  async buscarUsuarios(query) {
    try {
      const response = await axios.get(`${API_URL}/search?q=${query}`);
      return response.data;
    } catch (error) {
      console.error('Error buscando usuarios:', error);
      throw error;
    }
  },

  // Obtener usuarios con filtros
  async obtenerUsuariosFiltrados(filtros = {}) {
    try {
      let url = API_URL;
      const params = new URLSearchParams();
      
      if (filtros.limit) params.append('limit', filtros.limit);
      if (filtros.skip) params.append('skip', filtros.skip);
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error('Error obteniendo usuarios filtrados:', error);
      throw error;
    }
  }
};