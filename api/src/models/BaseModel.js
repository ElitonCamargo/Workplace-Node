// models/BaseModel.js
import { strToBool } from '../utils/convert.js';

export default class BaseModel {
    /**
     * Classe base genérica para operações de banco de dados.
     * Fornece métodos comuns como CRUD, transações e paginação.
     * 
     * @param {import('mysql2/promise').Pool} dbPool - Pool de conexões MySQL
     * @param {string} tableName - Nome da tabela associada ao model
     * @param {object} [options] - Opções adicionais
     * @param {boolean} [options.softDelete=true] - Define se o delete será lógico (soft delete)
     */
    constructor(dbPool, tableName, options = {}) {
        this.dbPool = dbPool;
        this.tableName = tableName;
        this.softDelete = options.softDelete ?? true;
    }

    /**
     * Inicia uma transação no banco de dados.
     * Retorna uma conexão que deve ser usada nas queries dentro da transação.
     * 
     * @returns {Promise<import('mysql2/promise').PoolConnection>} Conexão ativa da transação
     * @throws {Error} Caso ocorra falha ao iniciar a transação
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
     * Efetiva (commit) as alterações feitas dentro da transação e libera a conexão.
     * 
     * @param {import('mysql2/promise').PoolConnection} connection - Conexão da transação
     * @returns {Promise<void>}
     * @throws {Error} Caso ocorra erro ao realizar o commit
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
     * Desfaz (rollback) as alterações feitas na transação e libera a conexão.
     * 
     * @param {import('mysql2/promise').PoolConnection} connection - Conexão da transação
     * @returns {Promise<void>}
     * @throws {Error} Caso ocorra erro ao realizar o rollback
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
     * Busca registros da tabela com suporte a paginação, filtros e ordenação.
     * 
     * @param {object} [options]
     * @param {number} [options.limit=50] - Quantidade máxima de registros retornados
     * @param {number} [options.offset=0] - Deslocamento inicial (para paginação)
     * @param {string} [options.orderBy='id'] - Campo utilizado na ordenação
     * @param {'ASC'|'DESC'} [options.order='ASC'] - Direção da ordenação
     * @param {object} [options.filters] - Filtros de busca (ex: { city: 'São Paulo' })
     * @returns {Promise<object[]>} Lista de registros encontrados
     * @throws {Error} Caso ocorra falha ao executar a consulta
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

            // console.log('Executing SQL:', sql, 'with params:', params);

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
     * Insere um novo registro na tabela.
     * 
     * @param {object} data - Dados a serem inseridos (chave: valor)
     * @param {import('mysql2/promise').PoolConnection} [connection=null] - Conexão opcional (para uso dentro de transações)
     * @returns {Promise<object>} Objeto contendo o ID gerado e os dados inseridos
     * @throws {Error} Caso ocorra erro na inserção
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
     * Atualiza um registro existente pelo ID.
     * 
     * @param {number|string} id - ID do registro a ser atualizado
     * @param {object} data - Campos e valores a serem atualizados
     * @param {import('mysql2/promise').PoolConnection} [connection=null] - Conexão opcional (para uso dentro de transações)
     * @returns {Promise<object|null>} Registro atualizado ou null se não encontrado
     * @throws {Error} Caso ocorra erro na atualização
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
     * Exclui um registro da tabela.
     * Se `softDelete` estiver habilitado, define `deleted_at = CURRENT_TIMESTAMP` (sem apagar fisicamente).
     * Caso contrário, remove o registro permanentemente.
     * 
     * @param {number|string} id - ID do registro a ser excluído
     * @param {import('mysql2/promise').PoolConnection} [connection=null] - Conexão opcional (para uso dentro de transações)
     * @returns {Promise<boolean>} Retorna `true` se a operação for bem-sucedida
     * @throws {Error} Caso ocorra erro na exclusão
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
                `Soft delete não está habilitado para a tabela ${this.tableName}.`
            );
        }

        const [result] = await this.dbPool.execute(
            `UPDATE ${this.tableName} SET deleted_at = NULL WHERE id = ? AND deleted_at IS NOT NULL`,
            [id]
        );

        return result.affectedRows > 0;
    }
}
