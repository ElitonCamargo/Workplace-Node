import * as responses from '../utils/responses.js';
 

export default class BaseController {   

    constructor(model, schema) {
        this.model = model;
        this.schema = schema;
    }

    // ---------------------
    // 🔍 Validação genérica
    // ---------------------
    validatePayload(data, isUpdate = false) {
        const errors = [];

        for (const field in this.schema) {
            const rules = this.schema[field];
            const value = data[field];

            if (!isUpdate && rules.required && (value === undefined || value === null)) {
                errors.push(`Campo "${field}" é obrigatório`);
                continue;
            }

            if (value !== undefined && value !== null && typeof value !== rules.type) {
                errors.push(`Campo "${field}" deve ser do tipo ${rules.type}`);
            }
        }

        return errors;
    }

    // ---------------------
    // 🧱 Métodos CRUD
    // ---------------------
    async create(req, res) {
        try {
            const errors = this.validatePayload(req.body);
            if (errors.length) 
                return responses.error(res, { statusCode: 400, message: `Erro de validação  ${errors.join(', ') }` });

            const result = await this.model.create(req.body);
            return responses.created(res, { data: result });
        } catch (err) {
            return responses.error(res, { message: err.message });
        }
    }

    async update(req, res) {
        try {
            const errors = this.validatePayload(req.body, true);
            if (errors.length)
                return responses.error(res, { statusCode: 400, message: `Erro de validação  ${errors.join(', ') }` });

            const { id } = req.params;
            if (!id) 
                return responses.error(res, { statusCode: 400, message: 'ID é obrigatório' });

            const result = await this.model.update(id, req.body);
            return responses.success(res, { data: result });
        } catch (err) {
            return responses.error(res, { message: err.message });
        }
    }
    
    async delete(req, res) {
        try {
            const { id } = req.params;
            if (!id) 
                return responses.error(res, { statusCode: 400, message: 'ID é obrigatório' });

            await this.model.delete(id);
            return responses.noContent(res);
        } catch (err) {
            return responses.error(res, { message: err.message });
        }
    }

    async restore(req, res) {
        try {
            const { id } = req.params;
            if (!id) 
                return responses.error(res, { statusCode: 400, message: 'ID é obrigatório' });

            const result = await this.model.restore(id);
            if(!result) {
                return responses.notFound(res, { message: 'Registro não encontrado ou não está excluído.' });
            }
            return responses.success(res);
        } catch (err) {
            return responses.error(res, { message: err.message });
        }
    }
    
    async findById(req, res) {
        try {
            const { id } = req.params;
            if (!id) 
                return responses.error(res, { statusCode: 400, message: 'ID é obrigatório' });
            
            const result = await this.model.findById(id);
            if (!result) 
                return responses.notFound(res, { message: 'Registro não encontrado' });
            
            return responses.success(res, { data: result });
        } catch (err) {
            return responses.error(res, { message: err.message });
        }
    }


    async findAll(req, res) {
        try {
            const { limit, offset, orderBy, order, filters, filterWithLike } = req.body??{};

            const result = await this.model.findAll({
                limit: limit ? Number(limit) : 50,
                offset: offset ? Number(offset) : 0,
                orderBy: orderBy || 'id',
                order: order?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC',
                filters,
                filterWithLike
            });

            if(!result || result.length === 0) {
                return responses.notFound(res);
            }

            return responses.success(res, { data: result });
        } catch (error) {
            return responses.error(res, { message: `Erro ao buscar registros., ${error.message}` });
        }
    }

}
