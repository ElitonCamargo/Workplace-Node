// api/routes/index.js
import { Router } from 'express';
import infoRoutes from './info.js';
import userRoutes from './userRoutes.js';


const routes = Router();

routes.use('/', infoRoutes);

routes.use('/user', userRoutes);

export default routes;
