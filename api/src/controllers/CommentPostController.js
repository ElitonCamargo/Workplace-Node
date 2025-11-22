import BaseController from './BaseController.js';
import CommentPostModel from '../models/CommentPostModel.js';
import commentPostSchema from './schemas/commentPostSchema.js';
import dbPool from '../database/dbPool.js';

export class CommentPostController extends BaseController {
    constructor(dbPool){
        super(new CommentPostModel(dbPool), commentPostSchema);
    }
}

export default new CommentPostController(dbPool);
