import { Router } from 'express';
import userRoutes from './userRoutes.js';
import infoRoutes from './info.js';
import categoryRoutes from './categoryRoutes.js';

const router = Router();

router.use('/users', userRoutes);
router.use('/info', infoRoutes);
router.use('/category', categoryRoutes);

export default router;