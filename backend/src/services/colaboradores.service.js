import mongoose from 'mongoose';
import Colaborador from '../models/Colaborador.js';
import Receta from '../models/Receta.js';
import { HttpError } from '../utils/HttpError.js';

function validarId(id) {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, 'ID inválido');
}

export const listar = () => Colaborador.find().sort({ name: 1 });

export async function obtener(id) {
  validarId(id);
  const colaborador = await Colaborador.findById(id);
  if (!colaborador) throw new HttpError(404, 'Colaborador no encontrado');
  return colaborador;
}

// Recetas de un colaborador (un colaborador puede tener 0 o muchas)
export async function recetasDe(id) {
  await obtener(id);
  return Receta.find({ collaboratorId: id }).sort({ _id: -1 });
}

export const crear = (datos) => Colaborador.create(datos);

export async function actualizar(id, datos) {
  const colaborador = await obtener(id);
  colaborador.set(datos);
  return colaborador.save();
}

export async function eliminar(id) {
  const colaborador = await obtener(id);
  const cantidad = await Receta.countDocuments({ collaboratorId: id });
  if (cantidad > 0) {
    throw new HttpError(409, 'No se puede eliminar: el colaborador tiene recetas asociadas');
  }
  await colaborador.deleteOne();
}
