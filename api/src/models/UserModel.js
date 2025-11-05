// api/models/UserModel.js

import BaseModel from './BaseModel.js';
import { generateHash, compareHash } from '../utils/crypt.js';


export default class UserModel extends BaseModel {
     constructor(dbPool) {
        super(dbPool, 'Users', { softDelete: true });
    }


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

    async validate(id) {
        try {
            const validate = {"validated":true};
            return await super.update(id,validate);
        } catch (error) {
            console.error('Error fetching user by email:', error);
            throw error;
        }
    }

    async login(email, password){
        try{
            const user = await this.findByEmail(email);

            if(!user) return null;
            
            const passwordValid = await compareHash(password,user.password);

            if(!passwordValid) return null;

            return user;
        }
        catch (error){
            console.error('Error while logging in:', error);
            throw error;
        }
    }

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

