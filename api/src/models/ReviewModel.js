import BaseModel from './BaseModel.js';

export default class ReviewModel extends BaseModel {
    constructor(dbPool) {
        super(dbPool, 'Reviews', { softDelete: false });
    }
}
