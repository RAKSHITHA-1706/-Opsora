import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number()
    .int()
    .min(1)
    .max(65535)
    .default(5000),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  FRONTEND_URL: z
    .string()
    .url()
    .default("http://localhost:5173"),

  DATABASE_URL: z
    .string()
    .min(1, "Database URL is required"),

  JWT_SECRET: z
    .string()
    .min(64, "JWT secret is too short"),
});

export const env = envSchema.parse(process.env);