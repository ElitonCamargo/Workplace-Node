/** Converte string ou qualquer valor em booleano consistente.
 * Aceita 'true'/'false' (case-insensitive) ou retorna Boolean(value).
 * @param {any} value
 * @returns {boolean}
 */
export const strToBool = (value) => {
    if (typeof value === 'string') return value.toLowerCase() === 'true';
    return Boolean(value);
};