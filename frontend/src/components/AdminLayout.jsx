import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminLayout() {
    const { user, logout } = useAuth();

    return (
        <div className="admin">
        <aside className="admin-sidebar">
            <Link to="/admin" className="brand">Recetario · Admin</Link>

            <nav>
            <NavLink to="/admin" end>Panel</NavLink>
            <NavLink to="/admin/recetas">Recetas</NavLink>
            <NavLink to="/admin/colaboradores">Colaboradores</NavLink>
            <NavLink to="/admin/usuarios">Usuarios</NavLink>
            </nav>

            <div className="admin-sidebar-footer">
            <span className="muted">{user?.nombre}</span>
            <Link to="/" className="btn btn-secondary btn-sm">Ver sitio</Link>
            <button className="btn btn-secondary btn-sm" onClick={logout}>Salir</button>
            </div>
        </aside>

        <main className="admin-content">
            <Outlet />
        </main>
        </div>
    );
}