import { useEffect, useState } from 'react';
import { listarColaboradores } from '../services/colaboradoresService.js';
import Cargando from '../components/Cargando.jsx';
import Alert from '../components/Alert.jsx';

const FOTO = 'https://picsum.photos/200/200';

export default function ColaboradoresPage() {
  const [colaboradores, setColaboradores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    listarColaboradores()
      .then(setColaboradores)
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  return (
    <section>
      <h1 className="title">Colaboradores</h1>
      <Alert message={error} />
      {cargando && <Cargando texto="Cargando colaboradores..." />}

      {!cargando && !error && (
        <p className="count">{colaboradores.length} {colaboradores.length === 1 ? 'colaborador' : 'colaboradores'}</p>
      )}

      <div className="grid">
        {colaboradores.map((c) => (
          <article key={c._id} className="card colab-card">
            <img src={c.photo || FOTO} alt={c.name} onError={(e) => { e.currentTarget.src = FOTO; }} />
            <div className="card-body">
              <h3>{c.name}</h3>
              <p className="muted">{c.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}