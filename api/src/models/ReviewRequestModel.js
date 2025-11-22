import BaseModel from './BaseModel.js';

export default class ReviewRequestModel extends BaseModel {
    constructor(dbPool) {
        super(dbPool, 'Reviews_Requests', { softDelete: false });
    }
}
