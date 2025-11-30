import express from 'express';
/** Rotas de Reviews.
 * Público: leitura (lista/detalhe) com cache.
 * Protegido: criação e edição.
 */
import ReviewController from '../controllers/ReviewController.js';
import { cacheList, cacheItem, invalidatePrefix } from '../middlewares/cache.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
// Reviews públicos para exibir avaliações
router.get('/', cacheList, (req,res)=>ReviewController.findAll(req,res));
router.get('/:id', cacheItem, (req,res)=>ReviewController.findById(req,res));

// Ações protegidas
router.use(authenticate);
router.post('/', async (req,res)=>{
	await invalidatePrefix('cache:list:/api/reviews');
	ReviewController.create(req,res);
});
router.put('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/reviews');
	await invalidatePrefix('cache:list:/api/reviews');
	ReviewController.update(req,res);
});
router.patch('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/reviews');
	await invalidatePrefix('cache:list:/api/reviews');
	ReviewController.update(req,res);
});
router.delete('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/reviews');
	await invalidatePrefix('cache:list:/api/reviews');
	ReviewController.delete(req,res);
});
export default router;
