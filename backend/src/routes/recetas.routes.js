import { Router } from 'express';
import * as ctrl from '../controllers/recetas.controller.js';
import { verificarToken, soloAdmin } from '../middlewares/auth.middleware.js';
import { validarReceta } from '../middlewares/validate.middleware.js';

const router = Router();

// Lectura pública
router.get('/', ctrl.listar);
router.get('/:id', ctrl.obtener);

// Escritura: requiere token + rol admin (y datos válidos)
router.post('/', verificarToken, soloAdmin, validarReceta, ctrl.crear);
router.put('/:id', verificarToken, soloAdmin, validarReceta, ctrl.actualizar);
router.delete('/:id', verificarToken, soloAdmin, ctrl.eliminar);

export default router;
