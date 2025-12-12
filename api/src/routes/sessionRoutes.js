import { Router } from 'express';
import * as sessionController from '../controllers/SessionController.js';

const routes = Router();

routes.get('/:id', userController.getUserById);
routes.get('/', userController.findAllseUrs);
routes.post('/', userController.createUser);

export default routes;