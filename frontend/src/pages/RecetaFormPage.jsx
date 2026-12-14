import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { actualizarReceta, crearReceta, obtenerReceta } from '../services/recetasService.js';
import { listarColaboradores } from '../services/colaboradoresService.js';
import { validarReceta } from '../utils/validators.js';
import { SECCIONES } from '../utils/constants.js';
import FormField from '../components/FormField.jsx';
import Alert from '../components/Alert.jsx';
import { useToast } from '../context/ToastContext.jsx';

const VACIO = {
  name: '', section: 'postres', description: '', ingredients: '', img: '', link: '', collaboratorId: ''
};

// Sirve para crear (/recetas/nueva) y para editar (/recetas/:id/editar)
export default function RecetaFormPage() {
  const { id } = useParams();
  const esEdicion = Boolean(id);
  const navigate = useNavigate();
  const { toast } = useToast();

  const [form, setForm] = useState(VACIO);
  const [colaboradores, setColaboradores] = useState([]);
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState({ message: '', errors: [] });
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    async function cargar() {
      try {
        setColaboradores(await listarColaboradores());
        if (esEdicion) {
          const r = await obtenerReceta(id);
          setForm({
            name: r.name,
            section: r.section,
            description: r.description || '',
            ingredients: (r.ingredients || []).join(', '),
            img: r.img || '',
            link: r.link || '',
            collaboratorId: r.collaboratorId?._id || ''
          });
        }
      } catch (err) {
        setErrorServidor({ message: err.message, errors: [] });
      }
    }
    cargar();
  }, [id, esEdicion]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const erroresFront = validarReceta(form);
    setErrores(erroresFront);
    if (Object.keys(erroresFront).length > 0) return;

    setGuardando(true);
    setErrorServidor({ message: '', errors: [] });
    try {
      if (esEdicion) await actualizarReceta(id, form);
      else await crearReceta(form);
      toast(esEdicion ? 'Receta actualizada' : 'Receta creada');
      navigate('/admin/recetas');
    } catch (err) {
      setErrorServidor({ message: err.message, errors: err.errors });
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section className="form-card">
      <h1 className="title">{esEdicion ? 'Editar receta' : 'Nueva receta'}</h1>
      <Alert message={errorServidor.message} errors={errorServidor.errors} />

      <form onSubmit={handleSubmit} noValidate>
        <FormField label="Nombre *" name="name" value={form.name} onChange={handleChange} error={errores.name} />

        <FormField label="Sección *" name="section" as="select" value={form.section} onChange={handleChange} error={errores.section}>
          {SECCIONES.map((s) => <option key={s} value={s}>{s}</option>)}
        </FormField>

        <FormField label="Descripción" name="description" as="textarea" rows="3" value={form.description} onChange={handleChange} />

        <FormField label="Ingredientes (separados por coma)" name="ingredients" value={form.ingredients} onChange={handleChange} placeholder="Manzana, Harina, Azúcar" />

        <FormField label="URL de la imagen" name="img" value={form.img} onChange={handleChange} error={errores.img} placeholder="https://..." />

        <FormField label="Link a la receta" name="link" value={form.link} onChange={handleChange} error={errores.link} placeholder="https://..." />

        <FormField label="Colaborador" name="collaboratorId" as="select" value={form.collaboratorId} onChange={handleChange}>
          <option value="">-- Sin asignar --</option>
          {colaboradores.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </FormField>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/admin/recetas')}>Cancelar</button>
          <button type="submit" className="btn btn-primary" disabled={guardando}>
            {guardando ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </form>
    </section>
  );
}
