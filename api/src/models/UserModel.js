// api/models/UserModel.js

import BaseModel from './BaseModel.js';
import { generateHash } from '../utils/crypt.js';
// @typedef {import('../types/domain.js').User} User

/**
 * Model específico de Usuário.
 * Estende BaseModel adicionando operações de autenticação e busca por email.
 * @extends BaseModel<User>
 */


export default class UserModel extends BaseModel {
     constructor(dbPool) {
        super(dbPool, 'Users', { softDelete: true });
    }


    /**
     * Localiza usuário pelo email.
     * @param {string} email
     * @returns {Promise<User|null>}
     */
    async findByEmail(email) {
        try {
            const sql = `SELECT * FROM ${this.tableName} WHERE email = ? ${this.softDelete ? 'AND deleted_at IS NULL' : ''}`;     

            const [result] = await this.dbPool.execute(sql, [email]);

            return result[0] || null;
        } catch (error) {
            console.error('Error fetching user by email:', error);
            throw error;
        }
    }

    /**
     * Marca usuário como validado.
     * @param {number} id
     * @returns {Promise<User|null>}
     */
    async validate(id) {
        try {
            const validate = {"validated":true};
            return await super.update(id,validate);
        } catch (error) {
            console.error('Error fetching user by email:', error);
            throw error;
        }
    }



    /**
     * Sobrescreve create para hashear senha antes de inserir.
     * @param {Partial<User>} data
     * @returns {Promise<User|null>}
     */
    async create(data) {
        try {
            // Hash da senha antes de salvar no banco de dados
            const {password, ...rest} = data;
            const hashedPassword = await generateHash(password);
            const newUserData = { ...rest, password: hashedPassword };
            
            const user = await super.create(newUserData);
            if(!user)
                return null;
            delete user.password;
            return user;
        }
        catch (error) {
            console.error('Error in create:', error);
            throw error;
        }
    }
}

