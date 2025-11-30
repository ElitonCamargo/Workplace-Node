// utils/SessionCache.js
import redis from '../config/redis.js';

export class SessionCache {
  /**
   * @param {Object} redisClient Cliente Redis simplificado
   * @param {number} [defaultTTL=3600] Tempo padrão de expiração em segundos
   */
  constructor(redisClient, defaultTTL = 3600) {
    this.redis = redisClient;
    this.defaultTTL = defaultTTL;
  }

  getKey(userId, sessionId) {
    return `session:user:${userId}:${sessionId}`;
  }

  async addSession(sessionId, userId, token, validity = this.defaultTTL) {
    const key = this.getKey(userId, sessionId);
    const data = JSON.stringify({ userId, token });
    await this.redis.set(key, data, "EX", validity);
  }

  async findSession(userId, sessionId, token) {
    //console.log({userId, sessionId, token});
    const key = this.getKey(userId, sessionId);
    const stored = await this.redis.get(key);
    if (!stored) return false;
    try {
      const { token: savedToken } = JSON.parse(stored);
      return savedToken === token;
    } catch {
      return false;
    }
  }

  async extendValidity(userId, sessionId, additionalTime) {
    const key = this.getKey(userId, sessionId);
    const exists = await this.redis.exists(key);
    if (!exists) return false;
    await this.redis.expire(key, additionalTime);
    return true;
  }

  async removeSession(userId, sessionId) {
    await this.redis.del(this.getKey(userId, sessionId));
  }

  async listUserSessions(userId) {
    const pattern = `session:user:${userId}:*`;
    const keys = await this.redis.keys(pattern);
    if (keys.length === 0) return [];

    const sessions = [];
    for (const key of keys) {
      const data = await this.redis.get(key);
      if (!data) continue;
      try {
        const { token } = JSON.parse(data);
        const sessionId = key.split(":").pop();
        sessions.push({ sessionId, token });
      } catch {
        continue;
      }
    }
    return sessions;
  }

  async removeAllUserSessions(userId) {
    const pattern = `session:user:${userId}:*`;
    const keys = await this.redis.keys(pattern);
    if (keys.length === 0) return 0;
    await this.redis.del(keys);
    return keys.length;
  }
}

export default new SessionCache(redis,3600)