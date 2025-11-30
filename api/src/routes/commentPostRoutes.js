import express from 'express';
/** Rotas de Comentários de Post.
 * Público: leitura (lista/detalhe) com cache.
 * Protegido: mutações e restore exigem autenticação.
 */
import CommentPostController from '../controllers/CommentPostController.js';
import { cacheList, cacheItem, invalidatePrefix } from '../middlewares/cache.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
// Comentários de postagens públicos para visualização
router.get('/', cacheList, (req,res)=>CommentPostController.findAll(req,res));
router.get('/:id', cacheItem, (req,res)=>CommentPostController.findById(req,res));

// Demais ações protegidas
router.use(authenticate);
router.post('/', async (req,res)=>{
	await invalidatePrefix('cache:list:/api/comments');
	CommentPostController.create(req,res);
});
router.put('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/comments');
	await invalidatePrefix('cache:list:/api/comments');
	CommentPostController.update(req,res);
});
router.patch('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/comments');
	await invalidatePrefix('cache:list:/api/comments');
	CommentPostController.update(req,res);
});
router.delete('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/comments');
	await invalidatePrefix('cache:list:/api/comments');
	CommentPostController.delete(req,res);
});
router.post('/restore/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/comments');
	await invalidatePrefix('cache:list:/api/comments');
	CommentPostController.restore(req,res);
});
export default router;
