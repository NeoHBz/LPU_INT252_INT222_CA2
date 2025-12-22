import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const corsOriginSchema = z.preprocess((val) => {
  if (typeof val === "string") {
    const parts = val
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length > 1) return parts;
    return parts[0] ?? val;
  }
  return val;
}, z.union([
  z.string().url(),
  z.literal("localhost:*"),
  z.array(z.union([z.string().url(), z.literal("localhost:*")])).nonempty(),
]));

const configSchema = z.object({
  port: z.string().default("8513"),
  nodeEnv: z.enum(["development", "production", "test"]).default("development"),
  databaseUrl: z.string().url(),
  jwtSecret: z.string().min(10),
  jwtExpiresIn: z.string().default("7d"),
  corsOrigin: corsOriginSchema,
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
