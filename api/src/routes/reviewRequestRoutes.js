import express from 'express';
/** Rotas de Solicitações de Avaliação.
 * Exigem autenticação.
 */
import ReviewRequestController from '../controllers/ReviewRequestController.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
router.use(authenticate);
router.get('/', (req,res)=>ReviewRequestController.findAll(req,res));
router.get('/:id', (req,res)=>ReviewRequestController.findById(req,res));
router.post('/', (req,res)=>ReviewRequestController.create(req,res));
router.put('/:id', (req,res)=>ReviewRequestController.update(req,res));
router.patch('/:id', (req,res)=>ReviewRequestController.update(req,res));
router.delete('/:id', (req,res)=>ReviewRequestController.delete(req,res));
export default router;
