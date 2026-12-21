import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production"]).default("development"),

  PORT: z.coerce.number().default(5000),

  MONGO_URI: z.string().min(1),

  JWT_ACCESS_SECRET: z.string().min(20),

  JWT_REFRESH_SECRET: z.string().min(20),

  ACCESS_TOKEN_EXPIRE: z.string(),

  REFRESH_TOKEN_EXPIRE: z.string(),

  CLIENT_URL: z.string().url(),

  ADMIN_URL: z.string().url(),

  STRIPE_SECRET_KEY: z.string(),

  STRIPE_WEBHOOK_SECRET: z.string().optional(),

  CLOUDINARY_CLOUD_NAME: z.string(),

  CLOUDINARY_API_KEY: z.string(),

  CLOUDINARY_API_SECRET: z.string()
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("❌ Environment variable validation failed:\n");
  console.error(result.error.format());
  process.exit(1);
}

const env = result.data;


export default env;