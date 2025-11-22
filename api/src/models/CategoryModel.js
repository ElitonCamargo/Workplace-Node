import BaseModel from './BaseModel.js';

export default class CategoryModel extends BaseModel {
    constructor(dbPool) {
        super(dbPool, 'Categories', { softDelete: false });
    }
}
