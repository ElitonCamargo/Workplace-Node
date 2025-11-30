import BaseModel from './BaseModel.js';
import { generateToken } from '../utils/crypt.js';
import UserModel from './UserModel.js';
import { compareHash } from '../utils/crypt.js';

/** Model de Sessões (controle de validade de tokens). */
export default class SessionModel extends BaseModel {
  /** @param {MySqlPool} dbPool */
  constructor(dbPool) { super(dbPool, 'Sessions', { softDelete: false }); }

    /** Cria sessão gerando token aleatório.
     * @param {{user_id:number, validity:number}} data horas de validade
     * @returns {Promise<Session|null>} */
    async create(data = {user_id:0, validity:0}){      
        try {
          const{ user_id, validity } = data;
          const token = generateToken(64);
          const sql = 'INSERT INTO Sessions (user_id, token, validity) VALUES (?, ?, DATE_ADD(CURRENT_TIMESTAMP, INTERVAL ? HOUR))';
          const [result] = await this.dbPool.execute(sql, [user_id, token, validity]);
          if(result.affectedRows === 0) throw new Error('No records were entered.');
          return this.findById(result.insertId);
        } catch (error) { throw error; }     
    }

    /** Localiza sessão validando usuário e token.
     * @param {{id:number, user_id:number, token:string}} data
     * @returns {Promise<Session|null>} */
    async findSession(data = {id:0, user_id:0, token:''}){      
      try {
        const {id, user_id, token} = data;
        const session = await this.findById(id);
        if(!session) return null;        
        if(session.user_id != user_id) return null;
        if(session.token != token) return null;
        return session;
      } catch (error) { throw error; }
    }

    /** Estende validade em horas.
     * @param {{id:number, extra_hours:number}} data
     * @returns {Promise<boolean>} */
    async extendValidity(data = {id:0, extra_hours:0}){
      try {
        const {id, extra_hours} = data;
        const cmdSql = 'UPDATE Sessions SET validity = DATE_ADD(validity, INTERVAL ? HOUR) WHERE id = ?;';
        const [result] = await this.dbPool.execute(cmdSql, [extra_hours, id]);
        return result.affectedRows === 1;
      } catch (error) { throw error; }
    }


    /** Remove todas as sessões de um usuário.
     * @param {*} user_id 
     * @returns {Promise<boolean>} */
    async removeAllFromUser(user_id) {
      try {
        const cmdSql = 'DELETE FROM Sessions WHERE user_id = ?;';
        const [result] = await this.dbPool.execute(cmdSql, [Number(user_id)]);
        return result.affectedRows;
      } 
      catch (error) 
      { 
        throw error; 
      }
    }

    /**
     * Autentica credenciais retornando usuário ou null.
     * @param {string} email
     * @param {string} password
     * @returns {Promise<User|null>}
     */
    async authenticate(email, password){

        const userModel = new UserModel(this.dbPool);
        try{
            const user = await userModel.findByEmail(email);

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
}