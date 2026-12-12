import { Router } from 'express';
import * as ctrl from '../controllers/usuarios.controller.js';
import { verificarToken, soloAdmin } from '../middlewares/auth.middleware.js';
import { validarRol } from '../middlewares/validate.middleware.js';

const router = Router();

// Todo este recurso es del BackOffice: token + rol admin en todas las rutas
router.use(verificarToken, soloAdmin);

router.get('/', ctrl.listar);
router.patch('/:id/rol', validarRol, ctrl.cambiarRol);
router.delete('/:id', ctrl.eliminar);

export default router;
