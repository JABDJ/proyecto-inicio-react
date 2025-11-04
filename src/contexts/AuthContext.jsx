import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(false);

  const registrarUsuario = async (userData) => {
    try {
      setCargando(true);
      const response = await axios.post('https://dummyjson.com/users/add', {
        firstName: userData.nombre,
        lastName: userData.apellido,
        email: userData.email,
        username: userData.username,
        password: userData.password,
        age: userData.edad,
      }, {
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.data) {
        // IMPORTANTE: DummyJSON devuelve un ID temporal para usuarios agregados
        // Pero estos usuarios no se persisten realmente en su base de datos
        const usuarioRegistrado = {
          id: response.data.id,
          nombre: response.data.firstName,
          apellido: response.data.lastName,
          email: response.data.email,
          username: response.data.username,
          // Guardamos también las credenciales para poder hacer login después
          password: userData.password
        };
        
        setUsuario(usuarioRegistrado);
        
        // Guardar en localStorage para persistencia
        localStorage.setItem('usuarioRegistrado', JSON.stringify(usuarioRegistrado));
        
        return { success: true, data: response.data };
      }
    } catch (error) {
      console.error('Error en registro:', error);
      return { success: false, error: 'Error en el registro' };
    } finally {
      setCargando(false);
    }
  };

  const iniciarSesion = async (credentials) => {
    try {
      setCargando(true);
      
      // Primero intentamos login con usuarios predefinidos de DummyJSON
      const response = await axios.post('https://dummyjson.com/auth/login', {
        username: credentials.username,
        password: credentials.password,
        // expiresInMins: 60 // opcional: tiempo de expiración del token
      }, {
        headers: { 'Content-Type': 'application/json' }
      });

      if (response.data) {
        const usuarioLogueado = {
          id: response.data.id,
          nombre: response.data.firstName,
          apellido: response.data.lastName,
          email: response.data.email,
          username: response.data.username,
          token: response.data.token,
          imagen: response.data.image
        };
        
        setUsuario(usuarioLogueado);
        localStorage.setItem('usuario', JSON.stringify(usuarioLogueado));
        
        return { success: true, data: response.data };
      }
    } catch (error) {
      console.error('Error en login con API:', error);
      
      // Si falla con la API, intentamos con usuarios registrados localmente
      return await loginLocal(credentials);
    } finally {
      setCargando(false);
    }
  };

  // Función para login con usuarios registrados localmente
  const loginLocal = async (credentials) => {
    try {
      const usuarioGuardado = localStorage.getItem('usuarioRegistrado');
      
      if (usuarioGuardado) {
        const usuario = JSON.parse(usuarioGuardado);
        
        // Verificar credenciales
        if ((usuario.username === credentials.username || usuario.email === credentials.username) && 
            usuario.password === credentials.password) {
          
          setUsuario(usuario);
          return { success: true, data: usuario };
        }
      }
      
      return { success: false, error: 'Credenciales inválidas' };
    } catch (error) {
      return { success: false, error: 'Error en el login' };
    }
  };

  const cerrarSesion = () => {
    setUsuario(null);
    localStorage.removeItem('usuario');
    // No removemos usuarioRegistrado para mantener el registro
  };

  // Cargar usuario al iniciar la app
  React.useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    const usuarioRegistrado = localStorage.getItem('usuarioRegistrado');
    
    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    } else if (usuarioRegistrado) {
      setUsuario(JSON.parse(usuarioRegistrado));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ 
      usuario, 
      iniciarSesion, 
      cerrarSesion,
      registrarUsuario,
      cargando
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);