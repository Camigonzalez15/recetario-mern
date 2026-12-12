import * as authService from '../services/auth.service.js';

export async function register(req, res) {
  res.status(201).json(await authService.registrar(req.body));
}

export async function login(req, res) {
  res.json(await authService.iniciarSesion(req.body));
}

export async function me(req, res) {
  res.json(await authService.obtenerPerfil(req.user.id));
}
