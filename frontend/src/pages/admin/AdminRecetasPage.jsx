import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { eliminarReceta, listarRecetas } from '../../services/recetasService.js';
import { useBorradoConDeshacer } from '../../hooks/useBorradoConDeshacer.js';
import Cargando from '../../components/Cargando.jsx';
import Alert from '../../components/Alert.jsx';

export default function AdminRecetasPage() {
    const [recetas, setRecetas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    async function cargar() {
        try {
            setRecetas(await listarRecetas());
            setError('');
        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => { cargar(); }, []);

    const { ocultos, pedirBorrado } = useBorradoConDeshacer({
        eliminar: eliminarReceta,
        recargar: cargar,
        mensaje: (r) => `Receta "${r.name}" eliminada`
    });

    const visibles = recetas.filter((r) => !ocultos.includes(r._id));

    return (
        <section>
            <div className="admin-header">
                <h1 className="title">Recetas</h1>
                <Link to="/admin/recetas/nueva" className="btn btn-primary">+ Nueva receta</Link>
            </div>
            <Alert message={error} />

            {cargando ? (
                <Cargando texto="Cargando recetas..." />
            ) : (
                <>
                    <p className="count">{visibles.length} {visibles.length === 1 ? 'receta' : 'recetas'}</p>
                    <div className="table-wrap">
                        <table className="table">
                            <thead>
                                <tr><th>Nombre</th><th>Sección</th><th>Colaborador</th><th></th></tr>
                            </thead>
                            <tbody>
                                {visibles.map((r) => (
                                    <tr key={r._id}>
                                        <td>{r.name}</td>
                                        <td>{r.section}</td>
                                        <td>{r.collaboratorId?.name || '—'}</td>
                                        <td className="table-actions">
                                            <Link to={`/admin/recetas/${r._id}/editar`} className="btn btn-secondary btn-sm">Editar</Link>
                                            <button className="btn btn-danger btn-sm" onClick={() => pedirBorrado(r)}>Borrar</button>
                                        </td>
                                    </tr>
                                ))}
                                {visibles.length === 0 && (
                                    <tr><td colSpan="4" className="muted">No hay recetas.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </section>
    );
}