const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function esUrl(valor) {
  try {
    const u = new URL(valor);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

// Cada validador devuelve un objeto { campo: 'mensaje' }; vacío = todo ok.
export function validarRegistro({ nombre, email, password }) {
  const errores = {};
  if (nombre.trim().length < 2) errores.nombre = 'El nombre debe tener al menos 2 caracteres';
  if (!EMAIL_RE.test(email.trim())) errores.email = 'Ingresá un email válido';
  if (password.length < 6) errores.password = 'La contraseña debe tener al menos 6 caracteres';
  return errores;
}

export function validarLogin({ email, password }) {
  const errores = {};
  if (!EMAIL_RE.test(email.trim())) errores.email = 'Ingresá un email válido';
  if (!password) errores.password = 'Ingresá tu contraseña';
  return errores;
}

export function validarReceta({ name, section, link, img }) {
  const errores = {};
  if (name.trim().length < 2) errores.name = 'El nombre es obligatorio (mínimo 2 caracteres)';
  if (!section.trim()) errores.section = 'Elegí una sección';
  if (link.trim() && !esUrl(link.trim())) errores.link = 'Debe ser una URL válida (http o https)';
  if (img.trim() && !esUrl(img.trim())) errores.img = 'Debe ser una URL válida (http o https)';
  return errores;
}

export function validarColaborador({ name, photo }) {
  const errores = {};
  if (name.trim().length < 2) errores.name = 'El nombre es obligatorio (mínimo 2 caracteres)';
  if (photo.trim() && !esUrl(photo.trim())) errores.photo = 'Debe ser una URL válida (http o https)';
  return errores;
}
