import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { useBorradoConDeshacer } from '../../hooks/useBorradoConDeshacer.js';
import { cambiarRolUsuario, eliminarUsuario, listarUsuarios } from '../../services/usuariosService.js';
import Cargando from '../../components/Cargando.jsx';
import Alert from '../../components/Alert.jsx';

export default function AdminUsuariosPage() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    async function cargar() {
        try {
            setUsuarios(await listarUsuarios());
        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => { cargar(); }, []);

    const { ocultos, pedirBorrado } = useBorradoConDeshacer({
        eliminar: eliminarUsuario,
        recargar: cargar,
        mensaje: (u) => `Usuario ${u.email} eliminado`
    });

    const visibles = usuarios.filter((u) => !ocultos.includes(u._id));

    async function handleRol(u, rol) {
        try {
            setError('');
            await cambiarRolUsuario(u._id, rol);
            toast(`${u.nombre} ahora es ${rol}`);
            cargar();
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <section>
            <h1 className="title">Usuarios</h1>
            <Alert message={error} />

            {cargando ? (
                <Cargando texto="Cargando usuarios..." />
            ) : (
                <>
                    <p className="count">{visibles.length} {visibles.length === 1 ? 'usuario' : 'usuarios'}</p>
                    <div className="table-wrap">
                        <table className="table">
                            <thead>
                                <tr><th>Nombre</th><th>Email</th><th>Rol</th><th></th></tr>
                            </thead>
                            <tbody>
                                {visibles.map((u) => {
                                    const esYo = u._id === user.id;
                                    return (
                                        <tr key={u._id}>
                                            <td>{u.nombre}{esYo && ' (vos)'}</td>
                                            <td>{u.email}</td>
                                            <td>
                                                <select value={u.rol || 'user'} disabled={esYo} onChange={(e) => handleRol(u, e.target.value)}>
                                                    <option value="user">user</option>
                                                    <option value="admin">admin</option>
                                                </select>
                                            </td>
                                            <td className="table-actions">
                                                <button className="btn btn-danger btn-sm" disabled={esYo} onClick={() => pedirBorrado(u)}>Borrar</button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </section>
    );
}