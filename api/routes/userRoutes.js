import { Router } from 'express';
import UserController from '../controllers/UserController.js';

const routes = Router();

routes.get('/', UserController.getUserById);
routes.post('/', UserController.getUserByEmail);

export default routes;
