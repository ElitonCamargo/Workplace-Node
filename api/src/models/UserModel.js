import { generateHash, compareHash } from '../utils/crypt.js';

export default class UserModel {
    // Construtor da classe que recebe a pool de conexões do banco de dados e uma flag para soft delete
    constructor(dbPool, softDelete = true) {
        this.dbPool = dbPool;
        this.softDelete = softDelete;
    }
    // Método para obter um usuário pelo ID
    async getUserById(id) {
        try{
            const sql = 'SELECT * FROM Users WHERE id = ? ' + (this.softDelete ? ' AND deleted_at IS NULL' : '');
            const [rows] = await this.dbPool.execute(sql, [id]);
            return rows[0];
        }
        catch (error) {
            throw error;
        }
    }

    // Método para obter um usuário pelo email
    async getUserByEmail(email) {
        try{
            const sql = 'SELECT * FROM Users WHERE email = ? ' + (this.softDelete ? ' AND deleted_at IS NULL' : '');
            const [rows] = await this.dbPool.execute(sql, [email]);
            return rows[0];
        }
        catch (error) {
            throw error;
        }
    }
    
    // Método para criar um novo usuário
    async createUser(userData = {name:"", email:"", password:""}) {
        try{
            const {name, email, password} = userData;
            const hashedPassword = await generateHash(password);

            const sql = 'INSERT INTO Users (name, email, password) VALUES (?, ?, ?)';
            const [result] = await this.dbPool.execute(sql, [name, email, hashedPassword]);
            return this.getUserById(result.insertId);
        }
        catch (error) {
            throw error;
        }
    }

    // Método para buscar todos os usuários com opções de paginação, ordenação e filtros
    async findAllUser(options = {}) {
        try {
            // Definindo valores padrão para as opções
            const {
                limit = 50,
                offset = 0,
                orderBy = 'id',
                order = 'ASC',
                filters = {},
                filterWithLike = false
            } = options;


            const whereClauses = [];
            const params = [];

            // Adiciona condição para soft delete
            if (this.softDelete) whereClauses.push('deleted_at IS NULL');
            // Adiciona filtros dinâmicos
            for (const [key, value] of Object.entries(filters)) {
                if (value === null) continue;
                if (filterWithLike) {
                    whereClauses.push(`${key} LIKE ?`);
                    params.push(`%${value}%`);
                } else {
                    whereClauses.push(`${key} = ?`);
                    params.push(value);
                }
            }
            // Construindo a cláusula WHERE
            const whereSQL = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';
            const sql = `SELECT * FROM Users ${whereSQL} ORDER BY ${orderBy} ${order} LIMIT ${limit} OFFSET ${offset}`;


            const [rows] = await this.dbPool.execute(sql, params);
            return rows;
        }
        catch (error) {
            throw error;
        }
    }
    // Método para autenticar um usuário
    async authenticate (email, password){
        // Verifica se o usuário existe
        try{  
            console.log("5");
            // Buscar o usuário pelo email
            const userData = await this.getUserByEmail(email);
            if(!userData) return null;
            
            console.log("6");
            // Verifica se a senha está correta
            const isPasswordValid = await compareHash(password, userData.password);
            if(!isPasswordValid) return null;
            return userData;
        }
        catch (error) {
            throw error;
        }
    }
}