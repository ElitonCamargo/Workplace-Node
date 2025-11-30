import express from 'express';
import SessionController from '../controllers/SessionController.js';
import authenticate from '../middlewares/authenticate.js';



const router = express.Router();
// 🔓 Rotas públicas (sem autenticação)
router.post('/authenticate',(req, res)=>SessionController.authenticate(req, res));

router.use(authenticate);

router.delete('/logout',(req, res)=>SessionController.logout(req, res));
router.delete('/logoutall',(req, res)=>SessionController.logoutAll(req, res));

export default router;
