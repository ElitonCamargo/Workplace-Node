// api/routes/userRoutes.js
import express from 'express';
/** Rotas de Usuários.
 * Público: criação.
 * Protegido: validação, CRUD e restore.
 */
import UserController from '../controllers/UserController.js';
import authenticate from '../middlewares/authenticate.js';
    

const router = express.Router();
// 🔓 Rotas públicas (sem autenticação)
router.post('/', (req, res) => UserController.create(req, res));

// 🔒 A partir daqui, aplica autenticação a todas as rotas
router.use(authenticate);
router.patch('/validate/:id',(req, res)=>UserController.validate(req, res));
router.get('/', (req, res) => UserController.findAll(req, res));
router.get('/:id', (req, res) => UserController.findById(req, res));
router.get('/email/:email', (req, res) => UserController.findByEmail(req, res));
router.put('/:id', (req, res) => UserController.update(req, res));
router.patch('/:id', (req, res) => UserController.update(req, res));
router.delete('/:id', (req, res) => UserController.delete(req, res));
router.post('/restore/:id', (req, res) => UserController.restore(req, res));

export default router;
