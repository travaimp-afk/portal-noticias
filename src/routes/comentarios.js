import { Router } from 'express';
import * as controller from '../controllers/comentarioController.js';

const router = Router();

router.get('/', controller.listar);
router.post('/', controller.criar);
router.delete('/:id', controller.remover);

export default router;