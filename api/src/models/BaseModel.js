// models/BaseModel.js
import { strToBool } from '../utils/convert.js';
// @typedef {import('../types/external.js').MySqlPool} MySqlPool
// @typedef {import('../types/external.js').PoolConnection} PoolConnection

/**
 * @typedef {Object} FindAllOptions
 * @property {number} [limit=50] Quantidade máxima de registros retornados.
 * @property {number} [offset=0] Deslocamento inicial para paginação.
 * @property {string} [orderBy="id"] Campo para ordenação.
 * @property {('ASC'|'DESC')} [order="ASC"] Direção da ordenação.
 * @property {Object.<string, any>} [filters] Filtros chave:valor.
 * @property {boolean} [filterWithLike=false] Se verdadeiro aplica LIKE.
 */

/**
 * Classe base genérica para operações sobre uma tabela MySQL.
 * Fornece métodos CRUD, paginação, filtros, transações e suporte opcional a soft delete.
 * Subclasses devem apenas informar o nome da tabela e opção de soft delete.
 *
 * @example
 * class UserModel extends BaseModel { constructor(pool){ super(pool,'Users',{softDelete:true}); } }
 *
 * @template T
 */
export default class BaseModel {
    /**
     * @param {MySqlPool} dbPool Pool de conexões MySQL.
     * @param {string} tableName Nome da tabela.
     * @param {{softDelete?: boolean}} [options] Opções do model.
     */
    constructor(dbPool, tableName, options = {}) {
        this.dbPool = dbPool;
        this.tableName = tableName;
        this.softDelete = options.softDelete ?? true;
    }

    /**
     * Inicia uma transação no banco de dados.
     * @returns {Promise<PoolConnection>} Conexão ativa da transação
     */
    async beginTransaction() {
        try {
            const connection = await this.dbPool.getConnection();
            await connection.beginTransaction();
            return connection;
        }
        catch (error) {
            console.error('Error starting transaction:', error);
            throw error;
        }
    }

    /**
     * Efetiva (commit) alterações e libera conexão.
     * @param {PoolConnection} connection Conexão da transação
     * @returns {Promise<void>}
     */
    async commitTransaction(connection) {
        try {
            await connection.commit();
            connection.release();
        }
        catch (error) {
            console.error('Error committing transaction:', error);
            throw error;
        }
    }

    /**
     * Desfaz (rollback) alterações e libera conexão.
     * @param {PoolConnection} connection Conexão da transação
     * @returns {Promise<void>}
     */
    async rollbackTransaction(connection) {
        try {
            await connection.rollback();
            connection.release();
        }
        catch (error) {
            console.error('Error rolling back transaction:', error);
            throw error;
        }
    }

    /**
     * Busca registros com paginação, filtros e ordenação.
     * @param {FindAllOptions} [options] Opções de consulta.
     * @returns {Promise<T[]>} Lista de registros.
     * @throws {Error}
     */
    async findAll(options = {}) {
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
                if (strToBool(filterWithLike)) {
                    whereClauses.push(`${key} LIKE ?`);
                    params.push(`%${value}%`);
                } else {
                    whereClauses.push(`${key} = ?`);
                    params.push(value);
                }
            }

            const whereSQL = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';
            const sql = `SELECT * FROM ${this.tableName} ${whereSQL} ORDER BY ${orderBy} ${order} LIMIT ${limit} OFFSET ${offset}`;


            const [rows] = await this.dbPool.execute(sql, params);
            return rows;
        }
        catch (error) {
            console.error('Error in findAll:', error);
            throw error;
        }
    }

    /**
     * Busca um registro pelo seu ID.
     * 
     * @template T
     * @param {number|string} id - ID do registro
     * @returns {Promise<T|null>} Registro encontrado ou null se não existir
     * @throws {Error} Caso ocorra erro na consulta
     */
    async findById(id) {
        try {
            const condition = this.softDelete ? 'AND deleted_at IS NULL' : '';
            const [rows] = await this.dbPool.execute(
                `SELECT * FROM ${this.tableName} WHERE id = ? ${condition}`,
                [id]
            );
            return rows[0] || null;
        } catch (error) {
            console.error('Error in findById:', error);
            throw error;
        }
    }

    /**
     * Insere um novo registro.
     * @param {Object} data Dados a serem inseridos
     * @param {PoolConnection|null} [connection=null] Conexão opcional
     * @returns {Promise<Object>} Registro inserido
     */
    async create(data, connection = null) {
        try {
            const keys = Object.keys(data);
            const values = Object.values(data);
            const placeholders = keys.map(() => '?').join(', ');

            const sql = `INSERT INTO ${this.tableName} (${keys.join(', ')}) VALUES (${placeholders})`;

            const executor = connection || this.dbPool;
            const [result] = await executor.execute(sql, values);

            if(result.affectedRows === 0) {
                throw new Error('No records were entered.');
            }

            return this.findById(result.insertId);
        }
        catch (error) {
            console.error('Error in create:', error);
            throw error;
        }
    }

    /**
     * Atualiza registro.
     * @param {number|string} id ID
     * @param {Object} data Campos a atualizar
     * @param {PoolConnection|null} [connection=null] Conexão opcional
     * @returns {Promise<Object|null>} Registro atualizado
     */
    async update(id, data, connection = null) {
        try {
            const keys = Object.keys(data);
            const values = Object.values(data);
            const setClause = keys.map(k => `${k} = ?`).join(', ');

            const sql = `
            UPDATE ${this.tableName}
            SET ${setClause}, updated_at = CURRENT_TIMESTAMP
            WHERE id = ? `;

            const executor = connection || this.dbPool;
            await executor.execute(sql, [...values, id]);
            return this.findById(id);
        }
        catch (error) {
            console.error('Error in update:', error);
            throw error;
        }
    }

    /**
     * Exclui registro (soft ou hard).
     * @param {number|string} id ID
     * @param {PoolConnection|null} [connection=null] Conexão opcional
     * @returns {Promise<boolean>} Sucesso
     */
    async delete(id, connection = null) {
        try {
            const executor = connection || this.dbPool;
            let sql = '';

            if (this.softDelete) {
                sql = `UPDATE ${this.tableName} SET deleted_at = CURRENT_TIMESTAMP WHERE id = ? AND deleted_at IS NULL`;
            } else {
                sql = `DELETE FROM ${this.tableName} WHERE id = ?`;
            }

            const [result] = await executor.execute(sql, [id]);

            return result.affectedRows > 0;
        }
        catch (error) {
            console.error('Error in delete:', error);
            throw error;
        }
    }

    /**
    * Restaura um registro soft-deletado.
    * 
    * @param {number} id - ID do registro a restaurar
    * @returns {Promise<boolean>} Retorna `true` se foi restaurado com sucesso
    */
    async restore(id) {
        if (!this.softDelete) {
            throw new Error(
                `Logical exclusion is not enabled for ${this.tableName}.`
            );
        }

        const [result] = await this.dbPool.execute(
            `UPDATE ${this.tableName} SET deleted_at = NULL WHERE id = ? AND deleted_at IS NOT NULL`,
            [id]
        );

        return result.affectedRows > 0;
    }
}
