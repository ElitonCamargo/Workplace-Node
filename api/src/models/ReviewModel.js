import BaseModel from './BaseModel.js';

/** Model de Avaliações. */
export default class ReviewModel extends BaseModel {
    /** @param {MySqlPool} dbPool */
    constructor(dbPool) { super(dbPool, 'Reviews', { softDelete: false }); }
}
