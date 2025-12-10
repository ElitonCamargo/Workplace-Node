export default class UserModel {
    constructor(dbPool, softDelete = true) {
        this.dbPool = dbPool;
        this.softDelete = softDelete;
    }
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

    async findAllUser(options = {}) {
        try {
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

            if (this.softDelete) whereClauses.push('deleted_at IS NULL');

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

            const whereSQL = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';
            const sql = `SELECT * FROM Users ${whereSQL} ORDER BY ${orderBy} ${order} LIMIT ${limit} OFFSET ${offset}`;


            const [rows] = await this.dbPool.execute(sql, params);
            return rows;
        }
        catch (error) {
            throw error;
        }
    }

    async createUser(userData = {name:"", email:"", password:""}) {
        try{
            const {name, email, password} = userData;

            const sql = 'INSERT INTO Users (name, email, password) VALUES (?, ?, ?)';
            const [result] = await this.dbPool.execute(sql, [name, email, password]);
            return this.getUserById(result.insertId);
        }
        catch (error) {
            throw error;
        }
    }

}