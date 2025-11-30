import express from 'express';
/** Rotas de Perfis Favoritos.
 * Todas exigem autenticação.
 */
import FavoriteProfileController from '../controllers/FavoriteProfileController.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
router.use(authenticate);
router.get('/', (req,res)=>FavoriteProfileController.findAll(req,res));
router.get('/:id', (req,res)=>FavoriteProfileController.findById(req,res));
router.post('/', (req,res)=>FavoriteProfileController.create(req,res));
router.put('/:id', (req,res)=>FavoriteProfileController.update(req,res));
router.patch('/:id', (req,res)=>FavoriteProfileController.update(req,res));
router.delete('/:id', (req,res)=>FavoriteProfileController.delete(req,res));
export default router;
