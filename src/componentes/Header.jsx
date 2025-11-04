import LoginModal from './LoginModal';
import { useAuth } from '../contexts/AuthContext';

export default function Header({ onSearch, openCategories }) {
  const { usuario, cerrarSesion } = useAuth();

  return (
    <header className="sticky top-0 z-20 bg-slate-900/80 backdrop-blur shadow-lg h-16 flex items-center justify-between px-6">

      {/* Abre categorías */}
      <button onClick={openCategories} className="btn btn-ghost btn-sm btn-circle">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Buscador */}
      <input
        type="text"
        placeholder="Buscar productos…"
        onChange={(e) => onSearch(e.target.value)}
        className="input input-sm input-bordered w-full max-w-md bg-slate-800 text-white placeholder-slate-400 border-slate-700 focus:border-cyan-400"
      />

      {/* Mostrar usuario o botón de login */}
      {usuario ? (
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full bg-cyan-600 flex items-center justify-center text-white">
              <span className="font-bold">
                {usuario.nombre?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
          </label>
          <ul tabIndex={0} className="mt-3 p-2 shadow menu menu-compact dropdown-content bg-slate-800 rounded-box w-52">
            <li className="border-b border-slate-700">
              <div className="p-2">
                <p className="font-semibold text-white">{usuario.nombre} {usuario.apellido}</p>
                <p className="text-sm text-slate-400">{usuario.email}</p>
              </div>
            </li>
            <li><a className="text-white hover:bg-slate-700">Mi Perfil</a></li>
            <li>
              <button 
                onClick={cerrarSesion}
                className="text-red-400 hover:bg-slate-700 text-left"
              >
                Cerrar Sesión
              </button>
            </li>
          </ul>
        </div>
      ) : (
        <button
          className="btn btn-primary btn-sm"
          onClick={() => document.getElementById('login_modal').showModal()}
        >
         Registro
        </button>
      )}

      {/* Modal */}
      <LoginModal />
    </header>
  );
}