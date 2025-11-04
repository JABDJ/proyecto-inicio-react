import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [nombre, setNombre] = useState('');
  const { iniciarSesion } = useAuth();

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (nombre.trim()) {
      iniciarSesion(nombre);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <form onSubmit={manejarEnvio} className="card bg-base-100 p-6 shadow-xl">
        <h2 className="text-2xl font-bold mb-4">Iniciar Sesión</h2>
        <input
          type="text"
          placeholder="Tu nombre"
          className="input input-bordered w-full mb-4"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button className="btn btn-primary w-full">Entrar</button>
      </form>
    </div>
  );
};

export default Login;