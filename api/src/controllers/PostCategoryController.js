import BaseController from './BaseController.js';
import PostCategoryModel from '../models/PostCategoryModel.js';
import postCategorySchema from './schemas/postCategorySchema.js';
import dbPool from '../database/dbPool.js';

export class PostCategoryController extends BaseController {
    constructor(dbPool){
        super(new PostCategoryModel(dbPool), postCategorySchema);
    }
}

export default new PostCategoryController(dbPool);
