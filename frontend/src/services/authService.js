import { request } from './http.js';

export const registrar = (datos) => request('/auth/register', { method: 'POST', body: datos });
export const iniciarSesion = (datos) => request('/auth/login', { method: 'POST', body: datos });
export const obtenerPerfil = () => request('/auth/me');
