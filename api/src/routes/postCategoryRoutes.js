import express from 'express';
/** Rotas de Relacionamento Post-Categoria.
 * Exigem autenticação.
 */
import PostCategoryController from '../controllers/PostCategoryController.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
router.use(authenticate);
router.get('/', (req,res)=>PostCategoryController.findAll(req,res));
router.get('/:id', (req,res)=>PostCategoryController.findById(req,res));
router.post('/', (req,res)=>PostCategoryController.create(req,res));
router.put('/:id', (req,res)=>PostCategoryController.update(req,res));
router.patch('/:id', (req,res)=>PostCategoryController.update(req,res));
router.delete('/:id', (req,res)=>PostCategoryController.delete(req,res));
export default router;
