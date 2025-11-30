import BaseModel from './BaseModel.js';

/** Model de relacionamento Post ↔ Category. */
export default class PostCategoryModel extends BaseModel {
    /** @param {MySqlPool} dbPool */
    constructor(dbPool) { super(dbPool, 'Post_Categories', { softDelete: false }); }
}
