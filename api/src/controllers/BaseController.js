import * as responses from '../utils/responses.js';
// @typedef {import('../types/external.js').Request} Request
// @typedef {import('../types/external.js').Response} Response

/**
 * Controller base que aplica validação via schema e delega operações ao Model.
 * Schema: objeto de chaves com `{ type: string, required?: boolean }`.
 * Métodos retornam respostas padronizadas (util `responses.js`).
 *
 * @example
 * class UserController extends BaseController { constructor(pool){ super(new UserModel(pool), userSchema); } }
 * @typedef {Object} ValidationSchemaEntry
 * @property {string} type Tipo esperado (string|number|boolean|object)
 * @property {boolean} [required] Se o campo é obrigatório em criação.
 */
export default class BaseController {
    /**
     * @param {Object} model Instância do model (deve expor métodos CRUD).
     * @param {Record<string,ValidationSchemaEntry>} schema Definição dos campos.
     */
    constructor(model, schema) {
        this.model = model;
        this.schema = schema;
    }

    /**
     * Valida payload conforme schema.
     * @param {Object} data Dados recebidos.
     * @param {boolean} [isUpdate=false] Se true ignora obrigatórios ausentes.
     * @returns {string[]} Lista de erros (vazio se válido).
     */
    validatePayload(data, isUpdate = false) {
        const errors = [];
    
        const validateField = (field, rules, value, path = field) => {
            // Obrigatório
            if (!isUpdate && rules.required && (value === undefined || value === null)) {
                errors.push(`Campo "${path}" é obrigatório`);
                return;
            }
    
            // Se não existe, não valida mais nada
            if (value === undefined || value === null) return;
    
            // Tipo principal
            switch (rules.type) {
                case "string":
                case "number":
                case "boolean":
                    if (typeof value !== rules.type)
                        errors.push(`Campo "${path}" deve ser do tipo ${rules.type}`);
                    break;
    
                case "object":
                    if (typeof value !== "object" || Array.isArray(value))
                        errors.push(`Campo "${path}" deve ser um objeto`);
                    else if (rules.props) {
                        for (const subKey in rules.props) {
                            const subRules = rules.props[subKey];
                            validateField(`${path}.${subKey}`, subRules, value[subKey]);
                        }
                    }
                    break;
    
                case "array":
                    if (!Array.isArray(value)) {
                        errors.push(`Campo "${path}" deve ser um array`);
                        return;
                    }
    
                    // Se houver "items", valida cada item do array
                    if (rules.items) {
                        value.forEach((item, idx) => {
                            validateField(
                                `${path}[${idx}]`,
                                rules.items,
                                item
                            );
                        });
                    }
                    break;
    
                case "point":
                    if (
                        typeof value !== "object" ||
                        Array.isArray(value) ||
                        typeof value.x !== "number" ||
                        typeof value.y !== "number"
                    ) {
                        errors.push(`Campo "${path}" deve ser um point válido {x: number, y: number}`);
                    }
                    break;
    
                default:
                    errors.push(`Tipo "${rules.type}" não suportado no campo "${path}"`);
            }
        };
    
        // Loop principal
        for (const field in this.schema) {
            const rules = this.schema[field];
            const value = data[field];
            validateField(field, rules, value);
        }
    
        return errors;
    }

    /**
     * Cria novo registro.
     * @param {Request} req
     * @param {Response} res
     */
    async create(req, res) {
        console.log(req.body);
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

    /**
     * Atualiza registro existente.
     * @param {Request} req
     * @param {Response} res
     */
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

    /**
     * Exclui registro (soft/hard conforme Model).
     * @param {Request} req
     * @param {Response} res
     */
    async delete(req, res) {
        console.log(req.params);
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

    /**
     * Restaura registro soft deletado.
     * @param {Request} req
     * @param {Response} res
     */
    async restore(req, res) {
        try {
            const { id } = req.params;
            if (!id)
                return responses.error(res, { statusCode: 400, message: 'ID é obrigatório' });
            const result = await this.model.restore(id);
            if (!result) {
                return responses.notFound(res, { message: 'Registro não encontrado ou não está excluído.' });
            }
            return responses.success(res);
        } catch (err) {
            return responses.error(res, { message: err.message });
        }
    }

    /**
     * Busca registro por ID.
     * @param {Request} req
     * @param {Response} res
     */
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

    /**
     * Lista registros com paginação/filtros.
     * Query/body: limit, offset, orderBy, order, filters, filterWithLike.
     * @param {Request} req
     * @param {Response} res
     */
    async findAll(req, res) {
        try {  

            const source = (Object.keys(req.query).length ? req.query : req.body)??{};
            console.log("FindAll source:", source);
            
            const { limit, offset, orderBy, order, filters, filterWithLike } = source;
            const result = await this.model.findAll({
                limit: limit ? Number(limit) : 50,
                offset: offset ? Number(offset) : 0,
                orderBy: orderBy || 'id',
                order: order?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC',
                filters,
                filterWithLike
            });
            if (!result || result.length === 0) {
                return responses.notFound(res);
            }
            return responses.success(res, { data: result });
        } catch (error) {
            return responses.error(res, { message: `Erro ao buscar registros., ${error.message}` });
        }
    }
}
