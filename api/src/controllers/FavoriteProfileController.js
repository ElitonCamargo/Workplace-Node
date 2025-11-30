import BaseController from './BaseController.js';
import FavoriteProfileModel from '../models/FavoriteProfileModel.js';
import favoriteProfileSchema from './schemas/favoriteProfileSchema.js';
import dbPool from '../database/dbPool.js';
// @typedef {import('../types/domain.js').FavoriteProfile} FavoriteProfile

/** Controller de perfis favoritos. */
export class FavoriteProfileController extends BaseController { constructor(dbPool){ super(new FavoriteProfileModel(dbPool), favoriteProfileSchema); } }
export default new FavoriteProfileController(dbPool);
