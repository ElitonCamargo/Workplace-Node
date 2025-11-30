import BaseController from './BaseController.js';
import LikePostModel from '../models/LikePostModel.js';
import likePostSchema from './schemas/likePostSchema.js';
import dbPool from '../database/dbPool.js';
// @typedef {import('../types/domain.js').LikePost} LikePost

/** Controller de likes/dislikes de postagens. */
export class LikePostController extends BaseController { constructor(dbPool){ super(new LikePostModel(dbPool), likePostSchema); } }
export default new LikePostController(dbPool);
