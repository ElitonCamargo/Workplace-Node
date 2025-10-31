import { Router } from 'express';
import * as UserController from '../controllers/UserController.js';

const routes = Router();

routes.get('/', UserController.index);
routes.post('/', UserController.store);

export default routes;
