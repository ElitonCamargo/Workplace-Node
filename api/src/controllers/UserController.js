import UserModel from "../models/UserModel.js";
import dbPool from "../database/dbPool.js";
import * as responses from "../utils/responses.js"; // Importa o módulo de respostas padrão
import { validatePayload } from "../utils/helpers.js"; // Função para validar payloads
import userSchema from "../schemas/userSchema.js";
import { strToBool } from "../utils/convert.js";

const userModel = new UserModel(dbPool);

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
