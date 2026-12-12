import mongoose from 'mongoose';
import Usuario from '../models/Usuario.js';
import { HttpError } from '../utils/HttpError.js';

function validarId(id) {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, 'ID inválido');
}

// El password no sale nunca (el esquema lo tiene con select:false)
export const listar = () => Usuario.find().sort({ createdAt: -1 });

export async function cambiarRol(id, rol, adminId) {
  validarId(id);
  if (id === adminId) throw new HttpError(409, 'No podés cambiar tu propio rol');
  const usuario = await Usuario.findById(id);
  if (!usuario) throw new HttpError(404, 'Usuario no encontrado');
  usuario.rol = rol;
  return usuario.save();
}

export async function eliminar(id, adminId) {
  validarId(id);
  if (id === adminId) throw new HttpError(409, 'No podés eliminar tu propia cuenta');
  const usuario = await Usuario.findById(id);
  if (!usuario) throw new HttpError(404, 'Usuario no encontrado');
  await usuario.deleteOne();
}
