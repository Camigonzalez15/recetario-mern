import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { validarLogin } from '../utils/validators.js';
import FormField from '../components/FormField.jsx';
import Alert from '../components/Alert.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const erroresFront = validarLogin(form);
    setErrores(erroresFront);
    if (Object.keys(erroresFront).length > 0) return;

    try {
      setErrorServidor('');
      await login({ email: form.email.trim(), password: form.password });
      navigate(location.state?.from || '/', { replace: true });
    } catch (err) {
      setErrorServidor(err.message);
    }
  }

  return (
    <section className="form-card narrow">
      <h1 className="title">Ingresar</h1>
      <Alert message={errorServidor} />
      <form onSubmit={handleSubmit} noValidate>
        <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errores.email} />
        <FormField label="Contraseña" name="password" type="password" value={form.password} onChange={handleChange} error={errores.password} />
        <button type="submit" className="btn btn-primary full">Ingresar</button>
      </form>
      <p className="muted center">¿No tenés cuenta? <Link to="/register">Registrate</Link></p>
    </section>
  );
}
