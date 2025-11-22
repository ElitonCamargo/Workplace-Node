import BaseModel from './BaseModel.js';

export default class LikePostModel extends BaseModel {
    constructor(dbPool) {
        super(dbPool, 'Likes_Post', { softDelete: false });
    }
}
