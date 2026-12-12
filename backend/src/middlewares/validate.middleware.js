import mongoose from 'mongoose';
import { HttpError } from '../utils/HttpError.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const texto = (v) => (typeof v === 'string' ? v.trim() : '');

function esUrl(valor) {
  try {
    const u = new URL(valor);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

// Si hay errores corta con 400; si no, reemplaza req.body por los campos
// ya limpios (así el sistema solo recibe los campos que necesita).
function resolver(errors, limpio, req, next) {
  if (errors.length) throw new HttpError(400, 'Datos inválidos', errors);
  req.body = limpio;
  next();
}

export function validarRegistro(req, res, next) {
  const nombre = texto(req.body?.nombre);
  const email = texto(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const errors = [];

  if (nombre.length < 2) errors.push('El nombre debe tener al menos 2 caracteres');
  if (!EMAIL_RE.test(email)) errors.push('El email no es válido');
  if (password.length < 6) errors.push('La contraseña debe tener al menos 6 caracteres');

  resolver(errors, { nombre, email, password }, req, next);
}

export function validarLogin(req, res, next) {
  const email = texto(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const errors = [];

  if (!EMAIL_RE.test(email)) errors.push('El email no es válido');
  if (!password) errors.push('La contraseña es obligatoria');

  resolver(errors, { email, password }, req, next);
}

export function validarReceta(req, res, next) {
  const b = req.body || {};
  const name = texto(b.name);
  const section = texto(b.section).toLowerCase();
  const description = texto(b.description);
  const link = texto(b.link);
  const img = texto(b.img);
  const collaboratorId = texto(b.collaboratorId);
  const errors = [];

  // ingredients puede venir como array o como texto "a, b, c"
  const crudo = Array.isArray(b.ingredients) ? b.ingredients : texto(b.ingredients).split(',');
  const ingredients = crudo.map((i) => String(i).trim()).filter(Boolean);

  if (name.length < 2) errors.push('El nombre es obligatorio (mínimo 2 caracteres)');
  if (!section) errors.push('La sección es obligatoria');
  if (link && !esUrl(link)) errors.push('El link debe ser una URL válida (http o https)');
  if (img && !esUrl(img)) errors.push('La imagen debe ser una URL válida (http o https)');
  if (collaboratorId && !mongoose.isValidObjectId(collaboratorId)) {
    errors.push('El colaborador no es válido');
  }

  const limpio = { name, section, description, link, ingredients, collaboratorId: collaboratorId || null };
  if (img) limpio.img = img;

  resolver(errors, limpio, req, next);
}

export function validarColaborador(req, res, next) {
  const b = req.body || {};
  const name = texto(b.name);
  const photo = texto(b.photo);
  const description = texto(b.description);
  const errors = [];

  if (name.length < 2) errors.push('El nombre es obligatorio (mínimo 2 caracteres)');
  if (photo && !esUrl(photo)) errors.push('La foto debe ser una URL válida (http o https)');

  resolver(errors, { name, photo, description }, req, next);
}

export function validarRol(req, res, next) {
  const rol = texto(req.body?.rol);
  const errors = [];
  if (!['user', 'admin'].includes(rol)) errors.push('El rol debe ser "user" o "admin"');
  resolver(errors, { rol }, req, next);
}
