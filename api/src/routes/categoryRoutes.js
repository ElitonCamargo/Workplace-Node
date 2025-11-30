import express from 'express';
/** Rotas de Categorias.
 * Público: leitura.
 * Protegido: CRUD.
 */
import CategoryController from '../controllers/CategoryController.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
// Público
router.get('/', (req,res)=>CategoryController.findAll(req,res));
router.get('/:id', (req,res)=>CategoryController.findById(req,res));

// Protegido
router.use(authenticate);
router.post('/', (req,res)=>CategoryController.create(req,res));
router.put('/:id', (req,res)=>CategoryController.update(req,res));
router.patch('/:id', (req,res)=>CategoryController.update(req,res));
router.delete('/:id', (req,res)=>CategoryController.delete(req,res));
export default router;
