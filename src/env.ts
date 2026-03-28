import { z } from "zod";
import "dotenv/config";

const envSchema = z.object({
  API_BASE_URL: z.string().url(),
  AUTH_REDIRECT_URL: z.string().url(),
  DB_URL: z.string().url().min(1),
  JWT_SECRET_KEY: z.string().min(1),
  RESEND_API_KEY: z.string().min(1),
});

const _env = envSchema.safeParse(process.env);

if (_env.success === false) {
  if (
    process.env.DRIZZLE_KIT === "true" ||
    process.argv.includes("generate:pg")
  ) {
    console.warn(
      "⚠️  Warning: Missing some env vars for Drizzle Kit, but continuing...",
    );
  } else {
    console.error("❌ Invalid environment variables:", _env.error.format());
    throw new Error("Invalid environment variables.");
  }
}

export const env = _env.success
  ? _env.data
  : (process.env as unknown as z.infer<typeof envSchema>);
