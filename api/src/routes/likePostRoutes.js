import express from 'express';
/** Rotas de Likes/Dislikes de Post.
 * Todas exigem autenticação.
 */
import LikePostController from '../controllers/LikePostController.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
router.use(authenticate);
router.get('/', (req,res)=>LikePostController.findAll(req,res));
router.get('/:id', (req,res)=>LikePostController.findById(req,res));
router.post('/', (req,res)=>LikePostController.create(req,res));
router.put('/:id', (req,res)=>LikePostController.update(req,res));
router.patch('/:id', (req,res)=>LikePostController.update(req,res));
router.delete('/:id', (req,res)=>LikePostController.delete(req,res));
export default router;
