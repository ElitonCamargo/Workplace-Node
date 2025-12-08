// api/controllers/UserController.js

import UserModel from '../models/UserModel.js';
import * as responses from '../utils/responses.js';
// @typedef {import('../types/external.js').Request} Request
// @typedef {import('../types/external.js').Response} Response
import BaseController from './BaseController.js';
import dbPool from '../database/dbPool.js';
import userSchema from './schemas/userSchema.js';
// @typedef {import('../types/domain.js').User} User
// @typedef {import('../types/domain.js').Session} Session

/**
 * Controller de Usuário incluindo operações de autenticação e validação de conta.
 * Estende BaseController para CRUD genérico e adiciona endpoints específicos.
 */


export class UserController extends BaseController {
    constructor(dbPool) {
        super(
            new UserModel(dbPool), 
            userSchema
        );
    }

    /**
     * Busca usuário por email (param :email)
     * @param {Request} req
     * @param {Response} res
     */
    async findByEmail(req, res) {
        try {
            const { email } = req.params;
            const user = await this.model.findByEmail(email);

            if (!user) {
                return responses.notFound(res, { message: 'Usuário não encontrado.' });
            }

            return responses.success(res, { data: user });
        } catch (error) {
            return responses.error(res, { message: 'Erro ao buscar usuário.', error });
        }
    }

    
    /**
     * Valida conta de usuário (ativação).
     * Param :id
     * @param {Request} req
     * @param {Response} res
     */
    async validate(req, res){
        try{
            //Estamos recebendo o id apenas para teste, funturamente reseberemos um link de ativação.
            const  id  = req.id = parseInt(req.userId, 10);
            console.log("Validating user id:", id);

            if (!id) 
                return responses.error(res, { statusCode: 400, message: 'ID is required' });        

            const validated = await this.model.validate(id);
        
            if(!validated)
                return responses.notFound(res, { message: "Account not found"})

            return responses.success(res, { message: "Account successfully validated" });
        } catch (err) {
            return responses.error(res, { message: err.message });
        }

    }

    async delete(req, res) {
        try {
            //Delete do próprio usuário logado
            const reqWithParams = { ...req, params: { id: req.userId } };
            return super.delete(reqWithParams, res);

        } catch (err) {
            return responses.error(res, { message: err.message });
        }
    }
}

export default new UserController(dbPool);