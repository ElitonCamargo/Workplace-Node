import CategoryModel from "../models/CategoryModel.js";
import dbPool from "../database/dbPool.js";
import * as responses from "../utils/responses.js"; // Importa o módulo de respostas padrão
import { validatePayload } from "../utils/helpers.js"; // Função para validar payloads
import categorySchema from "../schemas/categorySchema.js";
import { strToBool } from "../utils/convert.js";

// Criando um objeto da model CategoryModel
const categoryModel = new CategoryModel(dbPool);

// Controlador para obter uma categoria pelo ID
export const getCategoryById = async (req, res) => {
    // Obtém o ID da categoria dos parâmetros da requisição
    const categoryId = parseInt(req.params.id, 10);

    // Tenta buscar a categoria pelo ID
    try {        
        const category = await categoryModel.getCategoryById(categoryId);
        if(!category){
            return responses.notFound(res, { message: 'Category not found' });
        }        
        return responses.success(res, { data: category });
    } 
    catch (error) {
        return responses.error(res, { message: error.message });
    }
};

// Controlador para criar uma nova categoria
export const createCategory = async (req, res) =>{
    try{
        // Valida o payload da requisição usando o schema definido
        const validationErrors = validatePayload(req.body, categorySchema);
        if(validationErrors.length > 0){
            return responses.badRequest(res, {message: 'ValidationErros', errors: validationErrors});
        }
        // Cria a nova categoria usando os dados do corpo da requisição
        const newCategory = await categoryModel.createCategory(req.body);
        return responses.created(res, {data: newCategory, message: 'Category created successfully'});
    }
    catch (error) {
        return responses.error(res, { message: error.message });
    }
}

// Controlador para adicionar um logo a uma categoria existente
export const addCategoryLogo = async (req, res) => {
    try {
        // Valida o payload da requisição usando o schema definido
        const validationErrors = validatePayload(req.body, categorySchema, true);
        if (validationErrors.length > 0) {
            return responses.badRequest(res, { message: 'ValidationErrors', errors: validationErrors });
        }

        // Obtém o ID da categoria dos parâmetros da requisição
        const categoryId = parseInt(req.params.id, 10);
        // Obtém o URL do logo do corpo da requisição
        const { logo } = req.body;
        
        // Adiciona o logo à categoria usando a model
        const updatedCategory = await categoryModel.addCategoryLogo(categoryId, logo);
        return responses.success(res, { data: updatedCategory, message: 'Category logo added successfully' });
    } 
    catch (error) {
        return responses.error(res, { message: error.message });
    }
}

// Controlador para buscar todas as categorias com opções de paginação, ordenação e filtros
export const findAllCategories = async (req, res) => {
    try{
        // Obtém os parâmetros da requisição (query ou body)
        const source = (Object.keys(req.query).length ? req.query : req.body)??{};
        console.log("FindAll source:", source);

        // Extrai os parâmetros relevantes
        const { limit, offset, orderBy, order, filters, filterWithLike } = source;
        // Monta o objeto de opções para a consulta
        const options = {
            limit: limit ? Number(limit): 50,
            offset: offset ? Number(offset): 0,
            orderBy: orderBy || 'id',
            order: order?.toUpperCase() ==='DESC' ? 'DESC' : 'ASC',
            filters,
            filterWithLike: strToBool(filterWithLike)
        };
        const result = await categoryModel.findAllCategories(options);

        // Verifica se algum resultado foi encontrado
        if(!result || result.length === 0){
            return responses.notFound(res, { message: 'No categories found'})
        }
        return responses.success(res, {data: result});
    }
    catch (error) {
        return responses.error(res, { message: error.message });
    }
} 