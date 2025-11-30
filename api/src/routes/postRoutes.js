import express from 'express';
/** Rotas de Postagens.
 * Público: listagem e item (cache).
 * Protegido: CRUD + restore requer autenticação.
 */
import PostController from '../controllers/PostController.js';
import { cacheList, cacheItem, invalidatePrefix } from '../middlewares/cache.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
// Rotas públicas de consulta
router.get('/', cacheList, (req,res)=>PostController.findAll(req,res));
router.get('/:id', cacheItem, (req,res)=>PostController.findById(req,res));

// Demais rotas protegidas
router.use(authenticate);
router.post('/', async (req,res)=>{
	await invalidatePrefix('cache:list:/api/posts');
	PostController.create(req,res);
});
router.put('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/posts');
	await invalidatePrefix('cache:list:/api/posts');
	PostController.update(req,res);
});
router.patch('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/posts');
	await invalidatePrefix('cache:list:/api/posts');
	PostController.update(req,res);
});
router.delete('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/posts');
	await invalidatePrefix('cache:list:/api/posts');
	PostController.delete(req,res);
});
router.post('/restore/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/posts');
	await invalidatePrefix('cache:list:/api/posts');
	PostController.restore(req,res);
});
export default router;
