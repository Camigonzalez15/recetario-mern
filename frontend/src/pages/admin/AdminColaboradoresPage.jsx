import { useEffect, useState } from 'react';
import { crearColaborador, eliminarColaborador, listarColaboradores } from '../../services/colaboradoresService.js';
import { validarColaborador } from '../../utils/validators.js';
import { useToast } from '../../context/ToastContext.jsx';
import { useBorradoConDeshacer } from '../../hooks/useBorradoConDeshacer.js';
import FormField from '../../components/FormField.jsx';
import Cargando from '../../components/Cargando.jsx';
import Alert from '../../components/Alert.jsx';

const VACIO = { name: '', photo: '', description: '' };

export default function AdminColaboradoresPage() {
    const { toast } = useToast();
    const [colaboradores, setColaboradores] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [form, setForm] = useState(VACIO);
    const [errores, setErrores] = useState({});
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState({ message: '', errors: [] });

    async function cargar() {
        try {
            setColaboradores(await listarColaboradores());
        } catch (err) {
            setError({ message: err.message, errors: [] });
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => { cargar(); }, []);

    const { ocultos, pedirBorrado } = useBorradoConDeshacer({
        eliminar: eliminarColaborador,
        recargar: cargar,
        mensaje: (c) => `Colaborador "${c.name}" eliminado`
    });

    const visibles = colaboradores.filter((c) => !ocultos.includes(c._id));
    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    async function handleSubmit(e) {
        e.preventDefault();
        const erroresFront = validarColaborador(form);
        setErrores(erroresFront);
        if (Object.keys(erroresFront).length > 0) return;

        setGuardando(true);
        try {
            setError({ message: '', errors: [] });
            await crearColaborador(form);
            setForm(VACIO);
            toast('Colaborador agregado');
            cargar();
        } catch (err) {
            setError({ message: err.message, errors: err.errors });
        } finally {
            setGuardando(false);
        }
    }

    return (
        <section>
            <h1 className="title">Colaboradores</h1>
            <Alert message={error.message} errors={error.errors} />

            <form className="form-card" style={{ marginLeft: 0 }} onSubmit={handleSubmit} noValidate>
                <h3>Agregar colaborador</h3>
                <FormField label="Nombre *" name="name" value={form.name} onChange={handleChange} error={errores.name} />
                <FormField label="URL de la foto" name="photo" value={form.photo} onChange={handleChange} error={errores.photo} placeholder="https://..." />
                <FormField label="Descripción" name="description" value={form.description} onChange={handleChange} />
                <button type="submit" className="btn btn-primary" disabled={guardando}>
                    {guardando ? 'Guardando...' : 'Guardar colaborador'}
                </button>
            </form>

            {cargando ? (
                <Cargando texto="Cargando colaboradores..." />
            ) : (
                <>
                    <p className="count">{visibles.length} {visibles.length === 1 ? 'colaborador' : 'colaboradores'}</p>
                    <div className="table-wrap">
                        <table className="table">
                            <thead>
                                <tr><th>Nombre</th><th>Descripción</th><th></th></tr>
                            </thead>
                            <tbody>
                                {visibles.map((c) => (
                                    <tr key={c._id}>
                                        <td>{c.name}</td>
                                        <td>{c.description || '—'}</td>
                                        <td className="table-actions">
                                            <button className="btn btn-danger btn-sm" onClick={() => pedirBorrado(c)}>Borrar</button>
                                        </td>
                                    </tr>
                                ))}
                                {visibles.length === 0 && (
                                    <tr><td colSpan="3" className="muted">No hay colaboradores.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </section>
    );
}