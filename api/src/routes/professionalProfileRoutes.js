import express from 'express';
/** Rotas de Perfis Profissionais.
 * Público: listagem e detalhe (cache).
 * Protegido: CRUD + restore.
 */
import ProfessionalProfileController from '../controllers/ProfessionalProfileController.js';
import { cacheList, cacheItem, invalidatePrefix } from '../middlewares/cache.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
// Rotas públicas de consulta de perfis
router.get('/', cacheList, (req,res)=>ProfessionalProfileController.findAll(req,res));
router.get('/:id', cacheItem, (req,res)=>ProfessionalProfileController.findById(req,res));

// Protegidas
router.use(authenticate);
router.get('/me/professional-profiles', (req,res)=>ProfessionalProfileController.findMyProfile(req,res));
router.post('/', async (req,res)=>{
	await invalidatePrefix('cache:list:/api/profiles');
	ProfessionalProfileController.create(req,res);
});
router.put('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/profiles');
	await invalidatePrefix('cache:list:/api/profiles');
	ProfessionalProfileController.update(req,res);
});
router.patch('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/profiles');
	await invalidatePrefix('cache:list:/api/profiles');
	ProfessionalProfileController.update(req,res);
});
router.delete('/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/profiles');
	await invalidatePrefix('cache:list:/api/profiles');
	ProfessionalProfileController.delete(req,res);
});
router.post('/restore/:id', async (req,res)=>{
	await invalidatePrefix('cache:item:/api/profiles');
	await invalidatePrefix('cache:list:/api/profiles');
	ProfessionalProfileController.restore(req,res);
});
export default router;
