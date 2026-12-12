import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { validarRegistro } from '../utils/validators.js';
import FormField from '../components/FormField.jsx';
import Alert from '../components/Alert.jsx';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: '', email: '', password: '' });
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState({ message: '', errors: [] });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const erroresFront = validarRegistro(form);
    setErrores(erroresFront);
    if (Object.keys(erroresFront).length > 0) return;

    try {
      setErrorServidor({ message: '', errors: [] });
      await register({ nombre: form.nombre.trim(), email: form.email.trim(), password: form.password });
      navigate('/', { replace: true });
    } catch (err) {
      setErrorServidor({ message: err.message, errors: err.errors });
    }
  }

  return (
    <section className="form-card narrow">
      <h1 className="title">Crear cuenta</h1>
      <Alert message={errorServidor.message} errors={errorServidor.errors} />
      <form onSubmit={handleSubmit} noValidate>
        <FormField label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} error={errores.nombre} />
        <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errores.email} />
        <FormField label="Contraseña" name="password" type="password" value={form.password} onChange={handleChange} error={errores.password} />
        <button type="submit" className="btn btn-primary full">Registrarme</button>
      </form>
      <p className="muted center">¿Ya tenés cuenta? <Link to="/login">Ingresá</Link></p>
    </section>
  );
}
