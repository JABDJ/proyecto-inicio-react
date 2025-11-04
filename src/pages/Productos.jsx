import React, { useEffect, useState } from 'react';
import { obtenerProductos } from '../services/productosService';
import { useAuth } from '../contexts/AuthContext';

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const { usuario, cerrarSesion } = useAuth();

  useEffect(() => {
    const cargar = async () => {
      const data = await obtenerProductos();
      setProductos(data);
    };
    cargar();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Hola, {usuario?.nombre}</h1>
        <button onClick={cerrarSesion} className="btn btn-outline btn-error">Cerrar Sesión</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {productos.map((prod) => (
          <div key={prod.id} className="card bg-base-100 shadow-xl">
            <figure>
              <img src={prod.thumbnail} alt={prod.title} className="h-48 w-full object-cover" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{prod.title}</h2>
              <p>{prod.description}</p>
              <div className="card-actions justify-end">
                <span className="text-primary font-bold">${prod.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Productos;