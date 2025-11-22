import BaseModel from './BaseModel.js';
import { generateToken } from '../utils/crypt.js';

export default class SessionModel extends BaseModel {
    constructor(dbPool) {
      super(dbPool, 'Sessions', { softDelete: false });
    }

    async create(data = {user_id:0, validity:0}){      
        try {
          const{ user_id, validity } = data;
          const token = generateToken(64);
          const sql = `INSERT INTO Sessions (user_id, token, validity) VALUES (?, ?, DATE_ADD(CURRENT_TIMESTAMP, INTERVAL ? HOUR)) `;

         const [result] = await this.dbPool.execute(sql, [user_id, token, validity]);

          if(result.affectedRows === 0) {
              throw new Error('No records were entered.');
          }

          return this.findById(result.insertId);
          
        } catch (error) {
          throw error;
        }     
    }

    async findSession(data = {id:0, user_id:0, token:''}){      
      try {
        const {id, user_id, token} = data;
        const session = await this.findById(id);
        if(!session) return null;
        if(session.user_id != user_id) return null;
        if(session.token != token) return null;

        return session;

      } catch (error) {
        throw error;
      }
    }

    async extendValidity(data = {id:0, extra_hours:0}){
      try {
        const {id, extra_hours} = data;
        const cmdSql = "UPDATE Sessions SET validity = DATE_ADD(validity, INTERVAL ? HOUR) WHERE id = ?;";
        
        const [result] = await this.dbPool.execute(cmdSql, [extra_hours, id]);
        return result.affectedRows == 1;
      } catch (error) {
        throw error;
      }
    }

}