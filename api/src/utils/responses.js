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


export const success = (res, { message = "Operação realizada com sucesso", data = null } = {}) => {
  return sendResponse(res, { success: true, statusCode: 200, message, data });
};


export const created = (res, { message = "Recurso criado com sucesso", data = null } = {}) => {
  return sendResponse(res, { success: true, statusCode: 201, message, data });
};


export const noContent = (res, { message = "Operação concluída" } = {}) => {
  return res.status(202).json({
    success: true,
    statusCode: 202,
    message,
    data: null,
    quant_rows: 0
  });
};


export const notFound = (res, { message = "Recurso não encontrado" } = {}) => {
  return sendResponse(res, { success: false, statusCode: 404, message, data: null, quant_rows: 0 });
};


export const error = (res, { statusCode = 500, message = "Erro interno do servidor", data = null } = {}) => {
  console.error(`Error response sent: [${statusCode}] ${message}`);
  return sendResponse(res, { success: false, statusCode, message, data });
};
