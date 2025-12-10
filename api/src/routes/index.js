import { Router } from 'express';
import userRoutes from './userRoutes.js';
import infoRoutes from './info.js';

const router = Router();

router.use('/users', userRoutes);
router.use('/info', infoRoutes);

export default router;