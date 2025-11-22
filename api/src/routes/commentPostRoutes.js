import express from 'express';
import CommentPostController from '../controllers/CommentPostController.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
// Comentários de postagens públicos para visualização
router.get('/', (req,res)=>CommentPostController.findAll(req,res));
router.get('/:id', (req,res)=>CommentPostController.findById(req,res));

// Demais ações protegidas
router.use(authenticate);
router.post('/', (req,res)=>CommentPostController.create(req,res));
router.put('/:id', (req,res)=>CommentPostController.update(req,res));
router.patch('/:id', (req,res)=>CommentPostController.update(req,res));
router.delete('/:id', (req,res)=>CommentPostController.delete(req,res));
router.post('/restore/:id', (req,res)=>CommentPostController.restore(req,res));
export default router;
