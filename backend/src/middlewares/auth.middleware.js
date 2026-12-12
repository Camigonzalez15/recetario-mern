import jwt from 'jsonwebtoken';
import { HttpError } from '../utils/HttpError.js';

// Protege rutas: exige un header "Authorization: Bearer <token>" válido.
// Si el token sirve, deja el id y el rol del usuario en req.user.
export function verificarToken(req, res, next) {
  const header = req.headers.authorization || '';
  const [tipo, token] = header.split(' ');

  if (tipo !== 'Bearer' || !token) {
    throw new HttpError(401, 'Necesitás iniciar sesión');
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, rol: payload.rol };
    next();
  } catch {
    throw new HttpError(401, 'Token inválido o vencido');
  }
}

// Se usa DESPUÉS de verificarToken: deja pasar solo a los administradores.
// 401 = no sabemos quién sos (sin sesión); 403 = sabemos quién sos pero no tenés permiso.
export function soloAdmin(req, res, next) {
  if (req.user?.rol !== 'admin') {
    throw new HttpError(403, 'Solo los administradores pueden hacer esto');
  }
  next();
}
