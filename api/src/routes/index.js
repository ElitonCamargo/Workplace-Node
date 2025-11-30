// api/routes/index.js
import { Router } from 'express';
/**
 * Agregador principal das rotas da API.
 * Cada recurso possui seu próprio arquivo de rotas.
 * Prefixos assumem montagem em /api/ no servidor.
 */
import infoRoutes from './info.js';
import userRoutes from './userRoutes.js';
import categoryRoutes from './categoryRoutes.js';
import commentPostRoutes from './commentPostRoutes.js';
import favoriteProfileRoutes from './favoriteProfileRoutes.js';
import likePostRoutes from './likePostRoutes.js';
import postRoutes from './postRoutes.js';
import postCategoryRoutes from './postCategoryRoutes.js';
import professionalProfileRoutes from './professionalProfileRoutes.js';
import reviewRoutes from './reviewRoutes.js';
import reviewRequestRoutes from './reviewRequestRoutes.js';
import sessionRoutes from './sessionRoutes.js';


const routes = Router();

routes.use('/', infoRoutes);

routes.use('/users', userRoutes);
routes.use('/categories', categoryRoutes);
routes.use('/comments', commentPostRoutes);
routes.use('/favorites', favoriteProfileRoutes);
routes.use('/likes', likePostRoutes);
routes.use('/posts', postRoutes);
routes.use('/post-categories', postCategoryRoutes);
routes.use('/profiles', professionalProfileRoutes);
routes.use('/reviews', reviewRoutes);
routes.use('/review-requests', reviewRequestRoutes);
routes.use('/sessions', sessionRoutes);

export default routes;
