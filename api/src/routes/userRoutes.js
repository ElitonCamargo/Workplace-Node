import { Router } from 'express';
import * as userController from '../controllers/UserController.js';
import authenticate from '../middlewares/authenticate.js';

const routes = Router();

routes.get('/:id', userController.getUserById);
routes.get('/', authenticate, userController.findAllseUrs);
routes.post('/', userController.createUser);
routes.post('/authenticate', userController.authenticate);


export default routes;