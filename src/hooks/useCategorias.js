import { useEffect, useState } from 'react';
import { obtenerCategorias } from '../services/productosService';

export const useCategorias = () => {
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    obtenerCategorias().then(setCategorias);
  }, []);

  return categorias;
};