import { getRedisClient } from "../config/redis.js";

export const cacheService = {
  async get(key) {
    const client = await getRedisClient();
    return client ? client.get(key) : null;
  },

  async set(key, value, expirationInSeconds = 60) {
    const client = await getRedisClient();
    if (!client) {
      return;
    }

    await client.set(key, value, {
      EX: expirationInSeconds,
    });
  },
};

