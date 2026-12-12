import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { eliminarReceta, listarRecetas } from '../../services/recetasService.js';
import Alert from '../../components/Alert.jsx';

export default function AdminRecetasPage() {
    const [recetas, setRecetas] = useState([]);
    const [error, setError] = useState('');

    async function cargar() {
        try {
        setRecetas(await listarRecetas());
        } catch (err) {
        setError(err.message);
        }
    }

    useEffect(() => { cargar(); }, []);

    async function handleEliminar(r) {
        if (!window.confirm(`¿Eliminar la receta "${r.name}"?`)) return;
        try {
        setError('');
        await eliminarReceta(r._id);
        cargar();
        } catch (err) {
        setError(err.message);
        }
    }

    return (
        <section>
        <div className="admin-header">
            <h1 className="title">Recetas</h1>
            <Link to="/admin/recetas/nueva" className="btn btn-primary">+ Nueva receta</Link>
        </div>
        <Alert message={error} />

        <div className="table-wrap">
            <table className="table">
            <thead>
                <tr><th>Nombre</th><th>Sección</th><th>Colaborador</th><th></th></tr>
            </thead>
            <tbody>
                {recetas.map((r) => (
                <tr key={r._id}>
                    <td>{r.name}</td>
                    <td>{r.section}</td>
                    <td>{r.collaboratorId?.name || '—'}</td>
                    <td className="table-actions">
                    <Link to={`/admin/recetas/${r._id}/editar`} className="btn btn-secondary btn-sm">Editar</Link>
                    <button className="btn btn-danger btn-sm" onClick={() => handleEliminar(r)}>Borrar</button>
                    </td>
                </tr>
                ))}
                {recetas.length === 0 && (
                <tr><td colSpan="4" className="muted">No hay recetas.</td></tr>
                )}
            </tbody>
            </table>
        </div>
        </section>
    );
}