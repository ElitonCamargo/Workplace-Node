// api/controllers/UserController.js

import UserModel from '../models/UserModel.js';
import SessionModel from '../models/SessionModel.js';
import * as responses from '../utils/responses.js';
import { buildToken } from '../utils/helpers.js';
import BaseController from './BaseController.js';
import dbPool from '../database/dbPool.js';
import userSchema from './schemas/userSchema.js';


export class UserController extends BaseController {
    constructor(dbPool) {
        super(
            new UserModel(dbPool), 
            userSchema
        );
    }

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

    async login(req, res){
        const { email, password } = req.body

        if (!email || typeof email !== 'string' || email.trim() === '') {
            return responses.error(res, { message: 'Email is required.' });
        }

        if (!password || typeof password !== 'string' || password.trim() === '') {
            return responses.error(res, { message: 'Password is required' });
        }

        let _email = email.trim().toLocaleLowerCase();
        let _password = password.trim().toLocaleLowerCase(); 

        const user = await this.model.login(_email, _password);

        if (!user) {
            return responses.notFound(res, { message: 'Invalid email or password' });
        }
        
        const session = await (new SessionModel(dbPool)).create({user_id: user.id, validity: 36});
       
        
        if(!session){
            responses.error(res, {message: "Error creating a session"})
        }
        // const token = `${result.id}.${result.user_id}.${result}`;
        const token = buildToken(session) ;
        const validity = session.validity;
        const data = {token,validity,user}

        return responses.success(res, { data: data });

    }
    
    async validate(req, res){
        //Estamos recebendo o id apenas para teste, funturamente reseberemos um link de ativação.
        const { id } = req.params;

        if (!id) 
            return responses.error(res, { statusCode: 400, message: 'ID is required' });        

        const validated = await this.model.validate(id);
       
        if(!validated)
            return responses.notFound(res, { message: "Account not found"})

        return responses.success(res, { message: "Account successfully validated" });

    }
}

export default new UserController(dbPool);