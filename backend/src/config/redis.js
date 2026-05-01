import { createClient } from "redis";

import { env } from "./env.js";

let redisClient = null;

export const getRedisClient = async () => {
  if (!env.redisUrl) {
    return null;
  }

  if (!redisClient) {
    redisClient = createClient({ url: env.redisUrl });
    redisClient.on("error", (error) => {
      console.error("Redis client error:", error.message);
    });
    await redisClient.connect();
  }

  return redisClient;
};

