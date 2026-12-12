import { request } from './http.js';

export const listarColaboradores = () => request('/colaboradores');
export const crearColaborador = (datos) => request('/colaboradores', { method: 'POST', body: datos });
export const eliminarColaborador = (id) => request(`/colaboradores/${id}`, { method: 'DELETE' });
