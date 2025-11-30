import BaseController from './BaseController.js';
import ReviewRequestModel from '../models/ReviewRequestModel.js';
import reviewRequestSchema from './schemas/reviewRequestSchema.js';
import dbPool from '../database/dbPool.js';
// @typedef {import('../types/domain.js').ReviewRequest} ReviewRequest

/** Controller de Solicitações de Avaliação. */
export class ReviewRequestController extends BaseController { constructor(dbPool){ super(new ReviewRequestModel(dbPool), reviewRequestSchema); } }
export default new ReviewRequestController(dbPool);
