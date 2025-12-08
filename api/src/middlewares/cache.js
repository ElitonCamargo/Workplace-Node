import redis from '../config/redis.js';
// @typedef {import('../types/external.js').Request} Request
// @typedef {import('../types/external.js').Response} Response
// @typedef {import('../types/external.js').NextFunction} NextFunction

/** Gera chave única para listagens (rota + query ordenada)
 * @param {Request} req
 * @returns {string} chave de cache
 */
function buildListKey(req) {
  const base = req.baseUrl + req.path; // ex: /api/posts
  const entries = Object.entries(req.query || {})
    .sort(([a],[b])=> a.localeCompare(b))
    .map(([k,v])=>`${k}=${v}`)
    .join('&');
  return entries ? `cache:list:${base}?${entries}` : `cache:list:${base}`;
}

/** Gera chave para item individual
 * @param {Request} req
 * @returns {string}
 */
function buildItemKey(req) {
  return `cache:item:${req.baseUrl}${req.path}`; // inclui /:id já resolvido
}

/** Middleware de cache para listagens (paginação e filtros).
 * Tenta retorno imediato; se não houver, intercepta res.json para armazenar.
 * TTL fixo de 300s.
 * @param {Request} req
 * @param {Response} res
 * @param {NextFunction} next
 */
export async function cacheList(req, res, next) {
  try {
    const key = buildListKey(req);
    const cached = await redis.get(key);
    if (cached) {
      const data = JSON.parse(cached);
      return res.status(200).json({ success:true, data, cached:true });
    }
    // Sobrescreve método de envio para armazenar
    const originalJson = res.json.bind(res);
    res.json = (payload) => {
      if (payload && payload.data) {
        redis.set(key, JSON.stringify(payload.data), 'EX', 300); // 5 min TTL
      }
      return originalJson(payload);
    };
    return next();
  } catch (e) {
    return next();
  }
}

/** Middleware de cache para item único.
 * @param {Request} req
 * @param {Response} res
 * @param {NextFunction} next
 */
export async function cacheItem(req, res, next) {
  try {
    const key = buildItemKey(req);
    const cached = await redis.get(key);
    if (cached) {
      const data = JSON.parse(cached);
      return res.status(200).json({ success:true, data, cached:true });
    }
    const originalJson = res.json.bind(res);
    res.json = (payload) => {
      if (payload && payload.data) {
        redis.set(key, JSON.stringify(payload.data), 'EX', 300);
      }
      return originalJson(payload);
    };
    return next();
  } catch (e) {
    return next();
  }
}

/** Invalida chaves por prefixo após mutações.
 * @param {string} prefix
 */
export async function invalidatePrefix(prefix) {
  try {
    const keys = await redis.keys(prefix + '*');
    if (keys.length) await redis.del(keys);
  } catch {}
}
