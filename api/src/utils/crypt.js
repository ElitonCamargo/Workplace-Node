import bcrypt from 'bcryptjs';
import crypto from 'crypto';

/** Gera hash bcrypt de um valor.
 * @param {string} value
 * @param {number} [saltRounds=10]
 * @returns {Promise<string>} hash
 */
export const generateHash = async (value, saltRounds = 10) => {
    return bcrypt.hash(value, saltRounds);
};

/** Compara valor com hash bcrypt.
 * @param {string} value
 * @param {string} hash
 * @returns {Promise<boolean>} se coincide
 */
export const compareHash = async (value, hash) => {
    return bcrypt.compare(value, hash);
};

/** Gera token aleatório hex.
 * @param {number} [n=64] bytes
 * @returns {string}
 */
export const generateToken = (n = 64) => crypto.randomBytes(n).toString('hex');