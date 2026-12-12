import { request } from './http.js';

export function listarRecetas({ section = '', name = '' } = {}) {
  const params = new URLSearchParams();
  if (section && section !== 'todas') params.set('section', section);
  if (name.trim()) params.set('name', name.trim());
  const query = params.toString();
  return request(`/recetas${query ? `?${query}` : ''}`);
}

export const obtenerReceta = (id) => request(`/recetas/${id}`);
export const crearReceta = (datos) => request('/recetas', { method: 'POST', body: datos });
export const actualizarReceta = (id, datos) => request(`/recetas/${id}`, { method: 'PUT', body: datos });
export const eliminarReceta = (id) => request(`/recetas/${id}`, { method: 'DELETE' });
