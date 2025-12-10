import { Router } from 'express';
import * as userController from '../controllers/UserController.js';

const routes = Router();

routes.get('/:id', userController.getUserById);
routes.get('/', userController.findAllseUrs);
routes.post('/', userController.createUser);

export default routes;