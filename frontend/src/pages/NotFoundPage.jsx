import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="form-card narrow center">
      <h1 className="title">404</h1>
      <p className="muted">Esa página no existe.</p>
      <Link to="/" className="btn btn-primary">Volver al inicio</Link>
    </section>
  );
}
