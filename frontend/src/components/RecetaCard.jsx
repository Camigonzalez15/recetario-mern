import { Link } from 'react-router-dom';
import { IMG_FALLBACK } from '../utils/constants.js';

export default function RecetaCard({ receta, puedeEditar, onEliminar }) {
  return (
    <article className="card">
      <div className="card-media">
        <img
          src={receta.img || IMG_FALLBACK}
          alt={receta.name}
          loading="lazy"
          onError={(e) => { e.currentTarget.src = IMG_FALLBACK; }}
        />
        <span className="badge">{receta.section}</span>
      </div>

      <div className="card-body">
        <h3>{receta.name}</h3>
        <p className="muted">{receta.description}</p>

        {receta.ingredients?.length > 0 && (
          <div className="pills">
            {receta.ingredients.map((i) => <span key={i} className="pill">{i}</span>)}
          </div>
        )}

        {receta.collaboratorId?.name && (
          <p className="colab">Por {receta.collaboratorId.name}</p>
        )}

        <div className="card-actions">
          {receta.link && (
            <a href={receta.link} target="_blank" rel="noopener noreferrer" className="link">
              Ver receta ↗
            </a>
          )}
          {puedeEditar && (
            <div className="actions">
              <Link to={`/recetas/${receta._id}/editar`} className="btn btn-secondary btn-sm">Editar</Link>
              <button className="btn btn-danger btn-sm" onClick={() => onEliminar(receta)}>Borrar</button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
