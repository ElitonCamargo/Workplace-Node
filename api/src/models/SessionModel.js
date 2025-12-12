import UserModel from "./UserModel.js";
import { compareHash, generateHash, generateToken } from '../utils/crypt.js';

export default class SessionModel {
     // Construtor da classe que recebe a pool de conexões do banco de dados e uma flag para soft delete
    constructor(dbPool, softDelete = true) {
        this.dbPool = dbPool;
        this.softDelete = softDelete;
    }
    
    // Método para obter uma sessão pelo ID
    async findSessionById(id){
        try{
            const sql = 'SELECT * FROM Sessions WHERE id = ? ';
            const [rows] = await this.dbPool.execute(sql, [id]);
            return rows[0];
        }
        catch (error) {
            throw error;
        }
    }

    // Método para buscar uma sessão com base em ID, user_id e token
    async findSession(data = {id:0, user_id:0, token:''}){      
      try {
        const {id, user_id, token} = data;
        const session = await this.findSessionById(id);
        if(!session) return null;        
        if(session.user_id != user_id) return null;
        if(session.token != token) return null;
        return session;
      } catch (error) { throw error; }
    }

    // Método para criar uma nova sessão
    async createSession (data = {user_id:0, validity:36}){
        try{
            // Lógica para criar uma nova sessão no banco de dados
            const {user_id, validity} = data; // validade em horas
            const token = generateToken(64); // Gera um token aleatório de 64 caracteres
            const sql = 'INSERT INTO Sessions (user_id, token, validity) VALUES (?, ?, DATE_ADD(CURRENT_TIMESTAMP, INTERVAL ? HOUR))';// Define a validade como a hora atual mais o número de horas especificado
            const [result] = await this.dbPool.execute(sql, [user_id, token, validity]);// Insere a nova sessão no banco de dados

            // Verifica se a inserção foi bem-sucedida
            if(result.affectedRows === 0) throw new Error("Failed to create session.");
            return this.findSessionById(result.insertId);
        }
        catch (error) {
            throw error;
        }
    }
}