import UserModel from "../models/UserModel.js";
import SessionModel from "../models/SessionModel.js";
import { buildToken } from "../utils/helpers.js";
import dbPool from "../database/dbPool.js";
import * as responses from "../utils/responses.js"; // Importa o módulo de respostas padrão
import { validatePayload } from "../utils/helpers.js"; // Função para validar payloads
import userSchema from "../schemas/userSchema.js";
import { strToBool } from "../utils/convert.js";

const userModel = new UserModel(dbPool);
const sessionModel = new SessionModel(dbPool);

export const getUserById = async (req, res) => {
    const userId = parseInt(req.params.id, 10);
    try {        
        const user = await userModel.getUserById(userId);
        if(!user){
            return responses.notFound(res, { message: 'User not found' });
        }        
        return responses.success(res, { data: user });
    } catch (error) {
        return responses.error(res, { message: error.message });
    }
};


export const findAllseUrs = async (req, res) => {   
    try {
        const source = (Object.keys(req.query).length ? req.query : req.body)??{};
            console.log("FindAll source:", source);
            
            const { limit, offset, orderBy, order, filters, filterWithLike } = source;
            const options = {
                limit: limit ? Number(limit) : 50,
                offset: offset ? Number(offset) : 0,
                orderBy: orderBy || 'id',
                order: order?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC',
                filters,
                filterWithLike: strToBool(filterWithLike)
            };
            const result = await userModel.findAllUser(options);

            if (!result || result.length === 0) {
                return responses.notFound(res, { message: 'No users found' });
            }
            return responses.success(res, { data: result });
        
    } catch (error) {
        return responses.error(res, { message: error.message });
    }
}

export const createUser = async (req, res) => {    
    try {
        const validationErrors = validatePayload(req.body, userSchema);
        if (validationErrors.length > 0) {
            return responses.badRequest(res, { message: "Validation errors", errors: validationErrors });
        }        
        const newUser = await userModel.createUser(req.body);
        return responses.created(res, { data: newUser, message: 'User created successfully' });
    } catch (error) {
        return responses.error(res, { message: error.message });
    }
};

/// Autentica um usuário e cria uma sessão
export const authenticate = async (req, res) => {
    try {   
        console.log("1");
        // Extrai email e password do corpo da requisição
        const { email, password } = req.body;
        if (!email || !password) {
            return responses.badRequest(res, { message: "Email and password are required." });
        }
        const _email = email.trim().toLowerCase();
        
        console.log("2");
        // Autentica o usuário
        const user = await userModel.authenticate(_email, password);
        
        console.log("3");
        if(!user){
            return responses.unauthorized(res, { message: 'Invalid email or password.' });
        }
        
        // Cria uma nova sessão para o usuário autenticado
        const session = await sessionModel.createSession({user_id: user.id, validity:36});
        if (!session) {
            return responses.error(res, { message: 'Failed to create user session.' });
        }

        console.log("4");
        // Constroi os dados em uma linha com o token
        const token = buildToken(session);
        const validity = session.validity;
        const data = {token, validity, user};
        return responses.success(res, { data:data });

    } catch (error) {
        return responses.error(res, { message: error.message });
    }
};