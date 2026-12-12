import * as recetasService from '../services/recetas.service.js';

// Express 5 captura solo los errores de funciones async y los manda al errorHandler,
// por eso no hace falta try/catch en cada controller.
export async function listar(req, res) {
  res.json(await recetasService.listar(req.query));
}

export async function obtener(req, res) {
  res.json(await recetasService.obtener(req.params.id));
}

export async function crear(req, res) {
  res.status(201).json(await recetasService.crear(req.body, req.user.id));
}

export async function actualizar(req, res) {
  res.json(await recetasService.actualizar(req.params.id, req.body));
}

export async function eliminar(req, res) {
  await recetasService.eliminar(req.params.id);
  res.status(204).send();
}
