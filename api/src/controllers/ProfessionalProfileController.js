import BaseController from './BaseController.js';
import ProfessionalProfileModel from '../models/ProfessionalProfileModel.js';
import professionalProfileSchema from './schemas/professionalProfileSchema.js';
import dbPool from '../database/dbPool.js';
import * as responses from '../utils/responses.js';
// @typedef {import('../types/domain.js').ProfessionalProfile} ProfessionalProfile

/** Controller de Perfis Profissionais. */
export class ProfessionalProfileController extends BaseController { 
    constructor(dbPool){ super(new ProfessionalProfileModel(dbPool), professionalProfileSchema); } 

    /** Cria um novo perfil profissional associando ao usuário logado. Body: ProfessionalProfile */
    /** @override */
    async create(req, res) {
        try {
            const data = req.body;
            data.user_id = parseInt(req.userId, 10);
            return super.create(req, res);           
        } 
        catch (err) {
            return responses.error(res, { message: err.message });
        }
    }

    async findMyProfile(req, res) {
        try {
            const userId = parseInt(req.userId, 10);
            const profile = await this.model.findByUserId(userId);
            if (!profile) {
                return responses.error(res, { statusCode: 404, message: 'Professional profile not found for the user.' });
            }
            return responses.success(res, { data: profile });
        } catch (error) {
            return responses.error(res, { message: error.message });
        }
    }
}
export default new ProfessionalProfileController(dbPool);
