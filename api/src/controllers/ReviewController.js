import BaseController from './BaseController.js';
import ReviewModel from '../models/ReviewModel.js';
import reviewSchema from './schemas/reviewSchema.js';
import dbPool from '../database/dbPool.js';

export class ReviewController extends BaseController {
    constructor(dbPool){
        super(new ReviewModel(dbPool), reviewSchema);
    }
}

export default new ReviewController(dbPool);
