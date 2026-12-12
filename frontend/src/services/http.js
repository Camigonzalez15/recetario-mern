const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';

// Único lugar donde se hace fetch: agrega el token (si hay) y unifica los errores.
export async function request(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = localStorage.getItem('token');
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor');
  }

  const data = res.status === 204 ? null : await res.json().catch(() => null);

  if (!res.ok) {
    const error = new Error(data?.message || 'Ocurrió un error');
    error.status = res.status;
    error.errors = data?.errors || [];
    throw error;
  }
  return data;
}
