import BaseModel from './BaseModel.js';

export default class PostModel extends BaseModel {
    constructor(dbPool) {
        super(dbPool, 'Posts', { softDelete: true });
    }
}
