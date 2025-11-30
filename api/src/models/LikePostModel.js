import BaseModel from './BaseModel.js';

/** Model de likes/dislikes em postagens. */
export default class LikePostModel extends BaseModel {
    /** @param {MySqlPool} dbPool */
    constructor(dbPool) { super(dbPool, 'Likes_Post', { softDelete: false }); }
}
