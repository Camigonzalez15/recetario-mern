import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { cambiarRolUsuario, eliminarUsuario, listarUsuarios } from '../../services/usuariosService.js';
import Alert from '../../components/Alert.jsx';

export default function AdminUsuariosPage() {
    const { user } = useAuth();
    const [usuarios, setUsuarios] = useState([]);
    const [error, setError] = useState('');

    async function cargar() {
        try {
        setUsuarios(await listarUsuarios());
        } catch (err) {
        setError(err.message);
        }
    }

    useEffect(() => { cargar(); }, []);

    async function handleRol(u, rol) {
        try {
        setError('');
        await cambiarRolUsuario(u._id, rol);
        cargar();
        } catch (err) {
        setError(err.message);
        }
    }

    async function handleEliminar(u) {
        if (!window.confirm(`¿Eliminar al usuario ${u.email}?`)) return;
        try {
        setError('');
        await eliminarUsuario(u._id);
        cargar();
        } catch (err) {
        setError(err.message);
        }
    }

    return (
        <section>
        <h1 className="title">Usuarios</h1>
        <Alert message={error} />

        <div className="table-wrap">
            <table className="table">
            <thead>
                <tr><th>Nombre</th><th>Email</th><th>Rol</th><th></th></tr>
            </thead>
            <tbody>
                {usuarios.map((u) => {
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
                        <button className="btn btn-danger btn-sm" disabled={esYo} onClick={() => handleEliminar(u)}>Borrar</button>
                    </td>
                    </tr>
                );
                })}
            </tbody>
            </table>
        </div>
        </section>
    );
}