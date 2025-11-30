import BaseModel from './BaseModel.js';

/** Model de Comentários de Post (soft delete habilitado). */
export default class CommentPostModel extends BaseModel {
    /** @param {MySqlPool} dbPool */
    constructor(dbPool) { super(dbPool, 'Comments_Post', { softDelete: true }); }
}
