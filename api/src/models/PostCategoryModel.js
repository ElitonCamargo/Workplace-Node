import BaseModel from './BaseModel.js';

export default class PostCategoryModel extends BaseModel {
    constructor(dbPool) {
        super(dbPool, 'Post_Categories', { softDelete: false });
    }
}
