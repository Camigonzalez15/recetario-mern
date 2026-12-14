import { useEffect, useState } from 'react';

export default function Cargando({ texto = 'Cargando...' }) {
    const [lento, setLento] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setLento(true), 5000);
        return () => clearTimeout(t);
    }, []);

    return (
        <div className="cargando" role="status">
            <span className="spinner" />
            <span>{texto}</span>
            {lento && <small>El servidor gratuito puede tardar hasta un minuto en despertar…</small>}
        </div>
    );
}

// Tarjetas "fantasma" que se ven mientras llegan las recetas
export function SkeletonGrid({ cantidad = 6 }) {
    return (
        <div className="grid" aria-busy="true">
            {Array.from({ length: cantidad }).map((_, i) => (
                <div key={i} className="card skeleton-card">
                    <div className="skeleton skeleton-img" />
                    <div className="card-body">
                        <div className="skeleton skeleton-line" />
                        <div className="skeleton skeleton-line short" />
                    </div>
                </div>
            ))}
        </div>
    );
}