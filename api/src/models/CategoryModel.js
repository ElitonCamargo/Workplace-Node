export default class CategoryModel {
    // Construtor da classe que recebe a pool de conexões do banco de dados e uma flag para soft delete
    constructor(dbPool, softDelete = true) {
        this.dbPool = dbPool;
        this.softDelete = softDelete;
    }

    // Método para obter uma categoria pelo ID
    async getCategoryById(id) {
        try {
            const sql = 'SELECT * FROM Categories WHERE id = ? ' + (this.softDelete ? ' AND deleted_at IS NULL' : '');
            const [rows] = await this.dbPool.execute(sql, [id]);
            return rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Método para criar uma nova categoria
    async createCategory(categoryData = { name: "" }) {
        try {
            const { name } = categoryData;
            const sql = 'INSERT INTO Categories (name) VALUES (?)';
            const [result] = await this.dbPool.execute(sql, [name]);
            return this.getCategoryById(result.insertId);
        } catch (error) {
            throw error;
        }
    }
    
    // Método para adicionar um logo a uma categoria existente
    async addCategoryLogo(categoryId, logo) {
        try {
            // Atualiza o campo logo da categoria com o URL fornecido
            const sql = 'UPDATE Categories SET logo = ? WHERE id = ?';
            await this.dbPool.execute(sql, [logo, categoryId]);
            return this.getCategoryById(categoryId);

        } catch (error) {
            throw error;
        }
    }

    // Método para buscar todas as categorias com opções de paginação, ordenação e filtros
    async findAllCategories(options = {}) {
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
                if (filterWithLike){
                    whereClauses.push(`${key} LIKE ?`);
                    params.push(`%${value}%`);
                } else{
                    whereClauses.push(`${key} = ?`);
                    params.push(value);
                }
            }
            // Construindo a cláusula WHERE
            const whereSQL = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';
            const sql = `SELECT * FROM Categories ${whereSQL} ORDER BY ${orderBy} ${order} LIMIT ${limit} OFFSET ${offset}`;
            const [rows] = await this.dbPool.execute(sql, params);
            return rows;
        } 
        catch (error) {
            throw error;
        }
    }
}