import BaseModel from './BaseModel.js';

export default class CommentPostModel extends BaseModel {
    constructor(dbPool) {
        super(dbPool, 'Comments_Post', { softDelete: true });
    }
}
