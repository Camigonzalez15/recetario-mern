import { useEffect, useState } from 'react';
import { crearColaborador, eliminarColaborador, listarColaboradores } from '../../services/colaboradoresService.js';
import { validarColaborador } from '../../utils/validators.js';
import FormField from '../../components/FormField.jsx';
import Alert from '../../components/Alert.jsx';

const VACIO = { name: '', photo: '', description: '' };

export default function AdminColaboradoresPage() {
    const [colaboradores, setColaboradores] = useState([]);
    const [form, setForm] = useState(VACIO);
    const [errores, setErrores] = useState({});
    const [error, setError] = useState({ message: '', errors: [] });

    async function cargar() {
        try {
        setColaboradores(await listarColaboradores());
        } catch (err) {
        setError({ message: err.message, errors: [] });
        }
    }

    useEffect(() => { cargar(); }, []);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    async function handleSubmit(e) {
        e.preventDefault();
        const erroresFront = validarColaborador(form);
        setErrores(erroresFront);
        if (Object.keys(erroresFront).length > 0) return;

        try {
        setError({ message: '', errors: [] });
        await crearColaborador(form);
        setForm(VACIO);
        cargar();
        } catch (err) {
        setError({ message: err.message, errors: err.errors });
        }
    }

    async function handleEliminar(c) {
        if (!window.confirm(`¿Eliminar a ${c.name}?`)) return;
        try {
        setError({ message: '', errors: [] });
        await eliminarColaborador(c._id);
        cargar();
        } catch (err) {
        setError({ message: err.message, errors: [] });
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
            <button type="submit" className="btn btn-primary">Guardar colaborador</button>
        </form>

        <div className="table-wrap">
            <table className="table">
            <thead>
                <tr><th>Nombre</th><th>Descripción</th><th></th></tr>
            </thead>
            <tbody>
                {colaboradores.map((c) => (
                <tr key={c._id}>
                    <td>{c.name}</td>
                    <td>{c.description || '—'}</td>
                    <td className="table-actions">
                    <button className="btn btn-danger btn-sm" onClick={() => handleEliminar(c)}>Borrar</button>
                    </td>
                </tr>
                ))}
                {colaboradores.length === 0 && (
                <tr><td colSpan="3" className="muted">No hay colaboradores.</td></tr>
                )}
            </tbody>
            </table>
        </div>
        </section>
    );
}