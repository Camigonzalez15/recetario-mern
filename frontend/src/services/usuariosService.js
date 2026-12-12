import { request } from './http.js';

export const listarUsuarios = () => request('/usuarios');
export const cambiarRolUsuario = (id, rol) => request(`/usuarios/${id}/rol`, { method: 'PATCH', body: { rol } });
export const eliminarUsuario = (id) => request(`/usuarios/${id}`, { method: 'DELETE' });