import BaseModel from './BaseModel.js';

/** Model de Perfil Profissional (soft delete). */
export default class ProfessionalProfileModel extends BaseModel {
    /** @param {MySqlPool} dbPool */
    constructor(dbPool) { super(dbPool, 'Professional_Profiles', { softDelete: true }); }

    /**
     * Insere um novo registro.
     * @param {Object} data Dados a serem inseridos
     * @param {PoolConnection|null} [connection=null] Conexão opcional
     * @returns {Promise<Object>} Registro inserido
     */
    async create(data) {
        try {
            const keys = Object.keys(data);
            const values = Object.values(data);

            const indexLocation = keys.indexOf('location');

            keys.splice(indexLocation, 1);
            values.splice(indexLocation, 1);            
            const placeholders = keys.map(() => '?').join(', '); 
            keys.push('location');

            const sql = `INSERT INTO ${this.tableName} (${keys.join(', ')}) VALUES (${placeholders}, ST_GeomFromText('POINT(${data.location.x} ${data.location.y})'))`;

            const executor = this.dbPool;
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

    async findByUserId(userId) {
        try {
            return super.findAll({ filters: { user_id: userId } });
        } catch (error) {
            console.error('Error in findByUserId:', error);
            throw error;
        }
    }
}
