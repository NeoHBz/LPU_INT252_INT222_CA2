import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const configSchema = z.object({
  port: z.string().default("8513"),
  nodeEnv: z.enum(["development", "production", "test"]).default("development"),
  databaseUrl: z.string().url(),
  jwtSecret: z.string().min(10),
  jwtExpiresIn: z.string().default("7d"),
  corsOrigin: z.string().url(),
});

type Config = z.infer<typeof configSchema>;

const parseConfig = (): Config => {
  const config = {
    port: process.env.PORT,
    nodeEnv: process.env.NODE_ENV,
    databaseUrl: process.env.DATABASE_URL,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN,
    corsOrigin: process.env.CORS_ORIGIN,
  };

  try {
    return configSchema.parse(config);
  } catch (error) {
    console.error("❌ Invalid environment variables:", error);
    throw new Error("Invalid environment configuration");
  }
};

export const config = parseConfig();
