import UserModel from '../models/UserModel.js';
import dbPool from '../database/dbPool.js';
import * as responses from  '../utils/responses.js';

const userModel = new UserModel(dbPool);

export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await userModel.findById(id);
        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('Error in getUserById controller:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

export const getUserByEmail = async (req, res) => {
    const { email } = req.params;    

    try {
        const user = await userModel.findByEmail(email);
        if (user) {
            return responses.success(res,{ data: user});
        } else {
            return responses.notFound(res, { message: 'Usuário não encontrado' });
        }
    } catch (error) {
        responses.error(res, { statusCode: 500, message: 'Erro interno do servidor' });
    }
};

export const createUser = async (req, res) => {
    // Lógica para criar um usuário
    res.status(201).json({ message: 'User created' });
};

export const getAllUsers = async (req, res) => {
    // Lógica para obter todos os usuários
    res.status(200).json({ users: [] });
};



