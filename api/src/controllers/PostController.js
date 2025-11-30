import BaseController from './BaseController.js';
import PostModel from '../models/PostModel.js';
import postSchema from './schemas/postSchema.js';
import dbPool from '../database/dbPool.js';
// @typedef {import('../types/domain.js').Post} Post

/** Controller de Postagens. */
export class PostController extends BaseController { constructor(dbPool){ super(new PostModel(dbPool), postSchema); } }
export default new PostController(dbPool);
