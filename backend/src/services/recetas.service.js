import mongoose from 'mongoose';
import Receta from '../models/Receta.js';
import { HttpError } from '../utils/HttpError.js';

// Filtro por dos campos: sección (exacta) y nombre (contiene, sin distinguir mayúsculas)
function armarFiltro({ section, name } = {}) {
  const filtro = {};
  if (typeof section === 'string' && section.trim() && section !== 'todas') {
    filtro.section = section.trim().toLowerCase();
  }
  if (typeof name === 'string' && name.trim()) {
    // se escapan los caracteres especiales para que no rompan la regex
    filtro.name = { $regex: name.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  }
  return filtro;
}

function validarId(id) {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, 'ID inválido');
}

export async function listar(query) {
  return Receta.find(armarFiltro(query)).populate('collaboratorId', 'name photo').sort({ _id: -1 });
}

export async function obtener(id) {
  validarId(id);
  const receta = await Receta.findById(id).populate('collaboratorId', 'name photo');
  if (!receta) throw new HttpError(404, 'Receta no encontrada');
  return receta;
}

export async function crear(datos, userId) {
  return Receta.create({ ...datos, creadaPor: userId });
}

async function obtenerExistente(id) {
  validarId(id);
  const receta = await Receta.findById(id);
  if (!receta) throw new HttpError(404, 'Receta no encontrada');
  return receta;
}

export async function actualizar(id, datos) {
  const receta = await obtenerExistente(id);
  receta.set(datos);
  return receta.save();
}

export async function eliminar(id) {
  const receta = await obtenerExistente(id);
  await receta.deleteOne();
}
