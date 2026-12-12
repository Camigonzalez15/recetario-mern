import { Router } from 'express';
import * as ctrl from '../controllers/colaboradores.controller.js';
import { verificarToken, soloAdmin } from '../middlewares/auth.middleware.js';
import { validarColaborador } from '../middlewares/validate.middleware.js';

const router = Router();

router.get('/', ctrl.listar);
router.get('/:id', ctrl.obtener);
router.get('/:id/recetas', ctrl.recetas);

router.post('/', verificarToken, soloAdmin, validarColaborador, ctrl.crear);
router.put('/:id', verificarToken, soloAdmin, validarColaborador, ctrl.actualizar);
router.delete('/:id', verificarToken, soloAdmin, ctrl.eliminar);

export default router;
