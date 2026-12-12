import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Usuario from '../models/Usuario.js';
import { HttpError } from '../utils/HttpError.js';

function firmarToken(usuario) {
  return jwt.sign({ id: usuario._id.toString(), rol: usuario.rol }, process.env.JWT_SECRET, { expiresIn: '2h' });
}

const datosPublicos = (u) => ({ id: u._id, nombre: u.nombre, email: u.email, rol: u.rol });

export async function registrar({ nombre, email, password }) {
  const existe = await Usuario.findOne({ email });
  if (existe) throw new HttpError(409, 'Ya existe un usuario con ese email');

  // Nunca se guarda la contraseña en texto plano: se guarda su hash
  const hash = await bcrypt.hash(password, 10);
  const usuario = await Usuario.create({ nombre, email, password: hash });

  return { token: firmarToken(usuario), user: datosPublicos(usuario) };
}

export async function iniciarSesion({ email, password }) {
  const usuario = await Usuario.findOne({ email }).select('+password');
  const ok = usuario && (await bcrypt.compare(password, usuario.password));
  // Mismo mensaje si falla el email o la contraseña (no damos pistas)
  if (!ok) throw new HttpError(401, 'Email o contraseña incorrectos');

  return { token: firmarToken(usuario), user: datosPublicos(usuario) };
}

export async function obtenerPerfil(id) {
  const usuario = await Usuario.findById(id);
  if (!usuario) throw new HttpError(404, 'Usuario no encontrado');
  return datosPublicos(usuario);
}
