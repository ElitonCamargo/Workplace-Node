import express from 'express';
import PostController from '../controllers/PostController.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
// Rotas públicas de consulta
router.get('/', (req,res)=>PostController.findAll(req,res));
router.get('/:id', (req,res)=>PostController.findById(req,res));

// Demais rotas protegidas
router.use(authenticate);
router.post('/', (req,res)=>PostController.create(req,res));
router.put('/:id', (req,res)=>PostController.update(req,res));
router.patch('/:id', (req,res)=>PostController.update(req,res));
router.delete('/:id', (req,res)=>PostController.delete(req,res));
router.post('/restore/:id', (req,res)=>PostController.restore(req,res));
export default router;
