import BaseModel from './BaseModel.js';

/** Model de Postagens (soft delete habilitado). */
export default class PostModel extends BaseModel {
    /** @param {MySqlPool} dbPool */
    constructor(dbPool) { super(dbPool, 'Posts', { softDelete: true }); }
}
