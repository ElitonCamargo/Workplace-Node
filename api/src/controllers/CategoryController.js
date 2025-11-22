import BaseController from './BaseController.js';
import CategoryModel from '../models/CategoryModel.js';
import categorySchema from './schemas/categorySchema.js';
import dbPool from '../database/dbPool.js';

export class CategoryController extends BaseController {
    constructor(dbPool){
        super(new CategoryModel(dbPool), categorySchema);
    }
}

export default new CategoryController(dbPool);
