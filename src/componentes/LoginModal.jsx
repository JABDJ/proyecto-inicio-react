import { useAuth } from '../contexts/AuthContext';
import { useState, useRef } from 'react';

export default function LoginModal() {
  const { iniciarSesion, registrarUsuario, cargando: contextoCargando } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [username, setUsername] = useState('');
  const [edad, setEdad] = useState('');
  const [esRegistro, setEsRegistro] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);
  const modalRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje('');

    try {
      let resultado;
      
      if (esRegistro) {
        // Validaciones de registro
        if (password.length < 6) {
          setMensaje('La contraseña debe tener al menos 6 caracteres');
          setCargando(false);
          return;
        }

        if (!username || !email || !nombre || !apellido) {
          setMensaje('Todos los campos son obligatorios');
          setCargando(false);
          return;
        }

        resultado = await registrarUsuario({
          nombre,
          apellido,
          email,
          username,
          password,
          edad: parseInt(edad) || 0
        });
      } else {
        // Login - usar el campo de email como username
        resultado = await iniciarSesion({
          username: email, // Puede ser email o username
          password
        });
      }

      if (resultado.success) {
        closeModal();
        limpiarFormulario();
      } else {
        setMensaje(resultado.error || 'Error en la autenticación');
      }
    } catch (error) {
      setMensaje('Error de conexión: ' + error.message);
    } finally {
      setCargando(false);
    }
  };

  const closeModal = () => {
    const modal = document.getElementById('login_modal');
    if (modal) {
      modal.close();
    }
    limpiarFormulario();
  };

  const handleBackdropClick = (e) => {
    // Cerrar modal al hacer click fuera del contenido
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  const limpiarFormulario = () => {
    setEmail('');
    setPassword('');
    setNombre('');
    setApellido('');
    setUsername('');
    setEdad('');
    setMensaje('');
  };

  const toggleModo = () => {
    setEsRegistro(!esRegistro);
    setMensaje('');
    // No limpiar completamente para mejor UX
    if (esRegistro) {
      setNombre('');
      setApellido('');
      setUsername('');
      setEdad('');
    }
  };

  // Credenciales de prueba para desarrollo
  const usarCredencialesPrueba = () => {
    setEmail('kminchelle');
    setPassword('0lelplR');
    setMensaje('✓ Credenciales de prueba cargadas. Haz click en Iniciar Sesión.');
  };

  return (
    <dialog 
      id="login_modal" 
      className="modal border-slate-700 bg-slate-800/80"
      onClick={handleBackdropClick}
    >
      <div className="modal-box bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl max-w-md p-6 relative">
        {/* Botón cerrar - CORREGIDO */}
        <button 
          className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4 text-slate-400 hover:text-white z-10"
          onClick={closeModal}
        >
          ✕
        </button>

        {/* Título */}
        <h3 className="font-bold text-2xl text-center mb-6 text-white">
          {esRegistro ? 'REGISTRO' : 'LOGIN'}
        </h3>

        {mensaje && (
          <div className={`alert ${mensaje.includes('✓') ? 'alert-success' : 'alert-error'} mb-4`}>
            <span>{mensaje}</span>
          </div>
        )}

        {/* Botón de credenciales de prueba - solo en login */}
        {!esRegistro && (
          <div className="mb-4">
            <button
              type="button"
              onClick={usarCredencialesPrueba}
              className="btn btn-outline btn-warning btn-sm w-full"
            >
              Usar Credenciales de Prueba
            </button>
            <p className="text-xs text-slate-400 mt-2 text-center">
              Usuario: kminchelle | Contraseña: 0lelplR
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Campos adicionales para registro */}
          {esRegistro && (
            <>
              <div className="flex gap-2">
                <div className="flex flex-col gap-2 flex-1">
                  <label className="text-sm font-medium text-slate-300">Nombre *</label>
                  <input 
                    type="text" 
                    placeholder="Nombre" 
                    className="input input-bordered w-full bg-slate-900 border-slate-600 text-white"
                    required 
                    value={nombre} 
                    onChange={(e) => setNombre(e.target.value)} 
                  />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <label className="text-sm font-medium text-slate-300">Apellido *</label>
                  <input 
                    type="text" 
                    placeholder="Apellido" 
                    className="input input-bordered w-full bg-slate-900 border-slate-600 text-white"
                    required 
                    value={apellido} 
                    onChange={(e) => setApellido(e.target.value)} 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-300">Username *</label>
                <input 
                  type="text" 
                  placeholder="Username" 
                  className="input input-bordered w-full bg-slate-900 border-slate-600 text-white"
                  required 
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)} 
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-300">Email *</label>
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="input input-bordered w-full bg-slate-900 border-slate-600 text-white"
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-300">Edad</label>
                <input 
                  type="number" 
                  placeholder="Edad" 
                  className="input input-bordered w-full bg-slate-900 border-slate-600 text-white"
                  min="1"
                  value={edad} 
                  onChange={(e) => setEdad(e.target.value)} 
                />
              </div>
            </>
          )}

          {/* Campos para login */}
          {!esRegistro && (
            <>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-300">Username o Email</label>
                <div className="flex items-center gap-2 bg-slate-900 border border-slate-600 rounded-lg px-3 py-2">
                  <svg className="w-4 h-4 opacity-70 flex-shrink-0" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4Zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10Z"/>
                  </svg>
                  <input 
                    type="text" 
                    placeholder="Username o Email" 
                    className="flex-1 bg-transparent text-white placeholder-slate-400 border-none outline-none text-sm"
                    required 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                  />
                </div>
              </div>
            </>
          )}

          {/* Contraseña */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-300">
              Contraseña {esRegistro && '(mínimo 6 caracteres)'}
            </label>
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-600 rounded-lg px-3 py-2">
              <svg className="w-4 h-4 opacity-70 flex-shrink-0" fill="currentColor" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M14 6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6ZM4 5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4Z" clipRule="evenodd"/>
              </svg>
              <input 
                type="password" 
                placeholder="Contraseña" 
                className="flex-1 bg-transparent text-white placeholder-slate-400 border-none outline-none text-sm"
                required 
                minLength={esRegistro ? 6 : 1}
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
              />
            </div>
          </div>

          {/* Botón Submit */}
          <button 
            type="submit"
            disabled={cargando || contextoCargando}
            className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:bg-cyan-800 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center"
          >
            {(cargando || contextoCargando) ? (
              <>
                <span className="loading loading-spinner loading-sm mr-2"></span>
                {esRegistro ? 'Registrando...' : 'Iniciando sesión...'}
              </>
            ) : (
              esRegistro ? 'Registrarse' : 'Iniciar Sesión'
            )}
          </button>

          {/* Toggle entre login y registro */}
          <div className="text-center text-sm mt-2 text-slate-400">
            {esRegistro ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'} 
            <button 
              type="button"
              onClick={toggleModo}
              className="text-cyan-400 hover:text-cyan-300 font-medium ml-1"
            >
              {esRegistro ? 'Inicia sesión' : 'Regístrate'}
            </button>
          </div>
        </form>
      </div>

      {/* Fondo del modal para cerrar al hacer click fuera */}
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={closeModal}>Cerrar</button>
      </form>
    </dialog>
  );
}