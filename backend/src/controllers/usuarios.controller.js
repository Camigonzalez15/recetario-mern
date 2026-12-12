import * as usuariosService from '../services/usuarios.service.js';

export async function listar(req, res) {
  res.json(await usuariosService.listar());
}

export async function cambiarRol(req, res) {
  res.json(await usuariosService.cambiarRol(req.params.id, req.body.rol, req.user.id));
}

export async function eliminar(req, res) {
  await usuariosService.eliminar(req.params.id, req.user.id);
  res.status(204).send();
}
