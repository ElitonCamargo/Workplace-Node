import BaseModel from './BaseModel.js';

export default class ProfessionalProfileModel extends BaseModel {
    constructor(dbPool) {
        super(dbPool, 'Professional_Profiles', { softDelete: true });
    }
}
