import axios from 'axios';

const API_URL = 'https://dummyjson.com/products';

export const obtenerProductos = async ({ categoria, busqueda } = {}) => {
  let url = API_URL;
  if (categoria) url += `/category/${categoria}`;
  if (busqueda) url += `/search?q=${busqueda}`;

  const { data } = await axios.get(url);
  return data.products;
};

export const obtenerCategorias = async () => {
  const { data } = await axios.get('https://dummyjson.com/products/category-list');
  return data; // array de strings
};