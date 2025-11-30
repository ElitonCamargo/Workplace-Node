import BaseModel from './BaseModel.js';

/** Model de Solicitações de Avaliação. */
export default class ReviewRequestModel extends BaseModel {
    /** @param {MySqlPool} dbPool */
    constructor(dbPool) { super(dbPool, 'Reviews_Requests', { softDelete: false }); }
}
