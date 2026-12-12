import * as colaboradoresService from '../services/colaboradores.service.js';

export async function listar(req, res) {
  res.json(await colaboradoresService.listar());
}

export async function obtener(req, res) {
  res.json(await colaboradoresService.obtener(req.params.id));
}

export async function recetas(req, res) {
  res.json(await colaboradoresService.recetasDe(req.params.id));
}

export async function crear(req, res) {
  res.status(201).json(await colaboradoresService.crear(req.body));
}

export async function actualizar(req, res) {
  res.json(await colaboradoresService.actualizar(req.params.id, req.body));
}

export async function eliminar(req, res) {
  await colaboradoresService.eliminar(req.params.id);
  res.status(204).send();
}
