import { Router } from 'express';
import * as ctrl from '../controllers/auth.controller.js';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { validarRegistro, validarLogin } from '../middlewares/validate.middleware.js';

const router = Router();

router.post('/register', validarRegistro, ctrl.register);
router.post('/login', validarLogin, ctrl.login);
router.get('/me', verificarToken, ctrl.me);

export default router;
