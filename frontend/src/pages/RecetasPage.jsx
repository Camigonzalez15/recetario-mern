import { useState } from 'react';
import { useRecetas } from '../hooks/useRecetas.js';
import { SECCIONES } from '../utils/constants.js';
import RecetaCard from '../components/RecetaCard.jsx';
import { SkeletonGrid } from '../components/Cargando.jsx';
import Alert from '../components/Alert.jsx';

export default function RecetasPage() {
  const [filtros, setFiltros] = useState({ section: 'todas', name: '' });
  const [busqueda, setBusqueda] = useState('');
  const { recetas, loading, error } = useRecetas(filtros);

  function handleBuscar(e) {
    e.preventDefault();
    setFiltros((f) => ({ ...f, name: busqueda }));
  }

  return (
    <section>
      <h1 className="title">Recetas</h1>

      <div className="tabs">
        {['todas', ...SECCIONES].map((s) => (
          <button
            key={s}
            className={`tab ${filtros.section === s ? 'active' : ''}`}
            onClick={() => setFiltros((f) => ({ ...f, section: s }))}
          >
            {s}
          </button>
        ))}
      </div>

      <form className="search" onSubmit={handleBuscar}>
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">Filtrar</button>
      </form>

      <Alert message={error} />

      {loading && <SkeletonGrid />}

      {!loading && !error && (
        <p className="count">{recetas.length} {recetas.length === 1 ? 'receta' : 'recetas'}</p>
      )}
      {!loading && !error && recetas.length === 0 && (
        <p className="muted">No hay recetas para mostrar con esos filtros.</p>
      )}

      {!loading && (
        <div className="grid">
          {recetas.map((r) => (
            <RecetaCard key={r._id} receta={r} />
          ))}
        </div>
      )}
    </section>
  );
}