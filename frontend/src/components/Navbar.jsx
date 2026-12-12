import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">Recetario app</Link>

        <nav className="nav-links">
          <NavLink to="/" end>Recetas</NavLink>
          <NavLink to="/colaboradores">Colaboradores</NavLink>
          {isAdmin && <NavLink to="/admin">Administración</NavLink>}
        </nav>

        <div className="nav-user">
          {isAuthenticated ? (
            <>
              <span className="nav-hello">Hola, {user.nombre}</span>
              <button className="btn btn-secondary" onClick={handleLogout}>Salir</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">Ingresar</Link>
              <Link to="/register" className="btn btn-primary">Registrarse</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}