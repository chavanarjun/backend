import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/intern-assignment",
  jwtSecret: process.env.JWT_SECRET || "unsafe-development-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173,http://127.0.0.1:5173",
  redisUrl: process.env.REDIS_URL || "",
  allowMemoryFallback: process.env.ALLOW_MEMORY_FALLBACK === "true",
};
