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

    async createUser(userData = {name:"", email:"", password:""}) {
        try{
            const {name, email, password} = userData;

            const sql = 'INSERT INTO Users (name, email, password) VALUES (?, ?, ?)';
            const [result] = await this.dbPool.query(sql, [name, email, password]);
            return this.getUserById(result.insertId);
        }
        catch (error) {
            throw error;
        }
    }


}

export default new UserModel(dbPool);