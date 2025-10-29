import db from '../database/connection.js';

class UserModel {

  static async create(data) {
    return await db('users').insert(data);
  }

  static async findById(id) {
    return await db('users').where({ id }).first();
  }

  static async findAll() {
    return await db('users').select('id', 'name', 'email', 'whatsapp');
  }

  static async update(id, data) {
    return await db('users').where({ id }).update(data);
  }

  static async delete(id) {
    return await db('users').where({ id }).del();
  }
}

export default UserModel;
