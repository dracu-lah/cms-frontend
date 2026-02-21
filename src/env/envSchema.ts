import { z } from "zod";

export const envSchema = z.object({
  VITE_API_URL: z.string().min(1, "API URL is required"),
  VITE_TESTING: z
    .string()
    .optional()
    .transform((val) => val === "true")
    .default(false),
  VITE_PERMISSION_BASED: z
    .string()
    .optional()
    .transform((val) => val !== "false")
    .default(true),
  DEV: z.boolean(),
});

export function getEnv(envVars: Record<string, unknown>) {
  const parsed = envSchema.safeParse(envVars);

  if (!parsed.success) {
    console.error(
      "❌ Invalid environment variables:",
      z.prettifyError(parsed.error),
    );
    throw new Error(
      "Invalid environment variables. Check the console for details.",
    );
  }
  return parsed.data;
}
