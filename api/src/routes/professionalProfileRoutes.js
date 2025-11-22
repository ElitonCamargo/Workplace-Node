import express from 'express';
import ProfessionalProfileController from '../controllers/ProfessionalProfileController.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
// Rotas públicas de consulta de perfis
router.get('/', (req,res)=>ProfessionalProfileController.findAll(req,res));
router.get('/:id', (req,res)=>ProfessionalProfileController.findById(req,res));

// Protegidas
router.use(authenticate);
router.post('/', (req,res)=>ProfessionalProfileController.create(req,res));
router.put('/:id', (req,res)=>ProfessionalProfileController.update(req,res));
router.patch('/:id', (req,res)=>ProfessionalProfileController.update(req,res));
router.delete('/:id', (req,res)=>ProfessionalProfileController.delete(req,res));
router.post('/restore/:id', (req,res)=>ProfessionalProfileController.restore(req,res));
export default router;
