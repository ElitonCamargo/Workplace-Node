import BaseModel from './BaseModel.js';

export default class FavoriteProfileModel extends BaseModel {
    constructor(dbPool) {
        super(dbPool, 'Favorite_Profiles', { softDelete: false });
    }
}
