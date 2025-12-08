// @typedef {import('../types/external.js').Response} Response
/**
 * Envia uma resposta padronizada para a API
 * @param {Response} res Objeto de resposta do Express
 * @param {Object} options Opções da resposta
 * @param {boolean} [options.success=true] Sucesso
 * @param {number} [options.statusCode=200] Código HTTP
 * @param {string} [options.message="Operação realizada com sucesso"] Mensagem
 * @param {any} [options.data=null] Dados
 * @param {number} [options.quant_rows=null] Quantidade de registros
 */
const sendResponse = (res, {
  success = true,
  statusCode = 200,
  message = "Operação realizada com sucesso",
  data = null,
  quant_rows = null
} = {}) => {
  return res.status(statusCode).json({
    success,
    statusCode,
    message,
    data,
    quant_rows: Array.isArray(data) ? data.length : quant_rows ?? (data ? 1 : 0)
  });
};

// - Resposta padrão de sucesso
/** Resposta de sucesso padrão.
 * @param {Response} res
 */
export const success = (res, { message = "Operação realizada com sucesso", data = null } = {}) => {
  return sendResponse(res, { success: true, statusCode: 200, message, data });
};

// - Recurso criado com sucesso (201)
/** Recurso criado (201).
 * @param {Response} res
 */
export const created = (res, { message = "Recurso criado com sucesso", data = null } = {}) => {
  return sendResponse(res, { success: true, statusCode: 201, message, data });
};

// - Sem conteúdo (202) → usado em deleções
/** Sem conteúdo (202 para deleção lógica).
 * @param {Response} res
 */
export const noContent = (res, { message = "Operação concluída" } = {}) => {
  return res.status(202).json({
    success: true,
    statusCode: 202,
    message,
    data: null,
    quant_rows: 0
  });
};

// - Recurso não encontrado (404)
/** Recurso não encontrado (404).
 * @param {Response} res
 */
export const notFound = (res, { message = "Recurso não encontrado" } = {}) => {
  return sendResponse(res, { success: false, statusCode: 404, message, data: null, quant_rows: 0 });
};

// - Erro de servidor ou regra de negócio
/** Erro interno ou regra de negócio.
 * @param {Response} res
 */
export const error = (res, { statusCode = 500, message = "Erro interno do servidor", data = null } = {}) => {
  console.error(`Error response sent: [${statusCode}] ${message}`);
  return sendResponse(res, { success: false, statusCode, message, data });
};
