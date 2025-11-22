import express from 'express';
import SessionController from '../controllers/SessionController.js';
import authenticate from '../middlewares/authenticate.js';

const router = express.Router();
router.use(authenticate);
router.get('/', (req,res)=>SessionController.findAll(req,res));
router.get('/:id', (req,res)=>SessionController.findById(req,res));
router.post('/', (req,res)=>SessionController.create(req,res));
router.put('/:id', (req,res)=>SessionController.update(req,res));
router.patch('/:id', (req,res)=>SessionController.update(req,res));
router.delete('/:id', (req,res)=>SessionController.delete(req,res));
router.post('/extend/:id', (req,res)=>SessionController.extend(req,res));
export default router;
