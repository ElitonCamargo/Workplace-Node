import BaseController from './BaseController.js';
import ProfessionalProfileModel from '../models/ProfessionalProfileModel.js';
import professionalProfileSchema from './schemas/professionalProfileSchema.js';
import dbPool from '../database/dbPool.js';

export class ProfessionalProfileController extends BaseController {
    constructor(dbPool){
        super(new ProfessionalProfileModel(dbPool), professionalProfileSchema);
    }
}

export default new ProfessionalProfileController(dbPool);
