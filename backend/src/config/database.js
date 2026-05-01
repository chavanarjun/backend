import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

import { env } from "./env.js";

let memoryServer = null;

export const connectDatabase = async () => {
  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 8000,
    });
    console.log("Connected to MongoDB");
  } catch (error) {
    if (!env.allowMemoryFallback) {
      throw error;
    }

    console.warn("Primary MongoDB connection failed, using in-memory MongoDB for development.");
    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri(), {
      dbName: "intern-assignment",
    });
    console.log("Connected to in-memory MongoDB");
  }
};
