import BaseModel from './BaseModel.js';

/** Model de perfis favoritos (junction user ↔ professional_profile). */
export default class FavoriteProfileModel extends BaseModel {
    /** @param {MySqlPool} dbPool */
    constructor(dbPool) { super(dbPool, 'Favorite_Profiles', { softDelete: false }); }
}
