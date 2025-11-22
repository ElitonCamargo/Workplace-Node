import express from 'express';
import ReviewController from '../controllers/ReviewController.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
// Reviews públicos para exibir avaliações
router.get('/', (req,res)=>ReviewController.findAll(req,res));
router.get('/:id', (req,res)=>ReviewController.findById(req,res));

// Ações protegidas
router.use(authenticate);
router.post('/', (req,res)=>ReviewController.create(req,res));
router.put('/:id', (req,res)=>ReviewController.update(req,res));
router.patch('/:id', (req,res)=>ReviewController.update(req,res));
router.delete('/:id', (req,res)=>ReviewController.delete(req,res));
export default router;
