import { useCallback, useEffect, useState } from 'react';
import { listarRecetas } from '../services/recetasService.js';

// Trae las recetas según los filtros y expone loading / error / recargar
export function useRecetas(filtros) {
  const [recetas, setRecetas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setRecetas(await listarRecetas(filtros));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filtros.section, filtros.name]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return { recetas, loading, error, recargar: cargar };
}
