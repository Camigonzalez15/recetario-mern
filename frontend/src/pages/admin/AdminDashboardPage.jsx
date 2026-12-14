import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listarRecetas } from '../../services/recetasService.js';
import { listarColaboradores } from '../../services/colaboradoresService.js';
import { listarUsuarios } from '../../services/usuariosService.js';
import Alert from '../../components/Alert.jsx';
import Cargando from '../../components/Cargando.jsx';

export default function AdminDashboardPage() {
    const [datos, setDatos] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        Promise.all([listarRecetas(), listarColaboradores(), listarUsuarios()])
        .then(([recetas, colaboradores, usuarios]) =>
            setDatos({ recetas: recetas.length, colaboradores: colaboradores.length, usuarios: usuarios.length })
        )
        .catch((err) => setError(err.message));
    }, []);

    return (
        <section>
        <h1 className="title">Panel de administración</h1>
        <Alert message={error} />
        {!datos && !error && <Cargando texto="Cargando panel..." />}
        {datos && (
            <div className="stats">
            <Link to="/admin/recetas" className="stat"><strong>{datos.recetas}</strong> Recetas</Link>
            <Link to="/admin/colaboradores" className="stat"><strong>{datos.colaboradores}</strong> Colaboradores</Link>
            <Link to="/admin/usuarios" className="stat"><strong>{datos.usuarios}</strong> Usuarios</Link>
            </div>
        )}
        </section>
    );
}