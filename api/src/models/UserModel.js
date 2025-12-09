import dbPool from "../database/dbPool";
class UserModel {
    constructor(dbPool) {
        this.dbPool = dbPool;
    }
    async getUserById(id) {
        try{
            const sql = 'SELECT * FROM Users WHERE id = ?';
            const [rows] = await this.dbPool.query(sql, [id]);
            return rows[0];
        }
        catch (error) {
            throw error;
        }
    }

    async createUser(userData) {
        try{
            
            const sql = 'INSERT INTO Users (name, email) VALUES (?, ?)';
            const [result] = await this.dbPool.query(sql, [userData.name, userData.email]);
            return { id: result.insertId, ...userData };
        }
        catch (error) {
            throw error;
        }
    }


}

export default new UserModel(dbPool);