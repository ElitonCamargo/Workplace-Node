// models/UserModel.js

import BaseModel from './BaseModel.js';


export default class UserModel extends BaseModel {
    /**
     * @param {import('mysql2/promise').Pool} dbPool
     */
     constructor(dbPool) {
        super(dbPool, 'Users', { softDelete: true });
    }

    /**
     * Buncar um usuário pelo email.
     * @param {string} email - O email do usuário a ser buscado
     * @returns {Promise<{
     *   id: number,
     *   name: string,
     *   email: string,
     *   password_hash: string,
     *   avatar: string|null,
     *   whatsapp: string|null,
     *   more_contacts: string|null,
     *   validated: boolean
     * }|null>} Retorna o usuário ou null se não encontrado
     * @throws {Error} Se ocorrer um erro na consulta
     */
    async findByEmail(email) {
        try {
            const [rows] = await this.dbPool.execute(
                `SELECT
                    id,
                    name,
                    email,
                    password_hash,
                    avatar,
                    whatsapp,
                    more_contacts,
                    validated
                FROM Users 
                WHERE id = ? AND deleted_at IS NULL`,
                [email]
            );

            return rows[0] || null;
        } catch (error) {
            console.error('Error fetching user by email:', error);
            throw error;
        }
    }

    /**
     * Busca um usuário pelo ID.
     * @function findById
     * @memberof UserModel
     * @param {number} id - O id do usuário a ser buscado
     * @returns {Promise<{
     *   id: number,
     *   name: string,
     *   email: string,
     *   password_hash: string,
     *   avatar: string|null,
     *   whatsapp: string|null,
     *   more_contacts: string|null,
     *   validated: boolean
     * }|null>} Retorna o usuário ou null se não encontrado
     * @throws {Error} Se ocorrer um erro na consulta
     */
    async findById() {}

}

