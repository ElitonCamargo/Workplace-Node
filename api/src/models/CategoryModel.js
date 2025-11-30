import BaseModel from './BaseModel.js';

/** Model de Categoria (não possui soft delete). */
export default class CategoryModel extends BaseModel {
    /** @param {MySqlPool} dbPool */
    constructor(dbPool) { super(dbPool, 'Categories', { softDelete: false }); }
}
