import { getEnv } from "./envSchema";

const envVars = {
  VITE_API_URL: import.meta.env.VITE_API_URL,
  VITE_TESTING: import.meta.env.VITE_TESTING,
  VITE_PERMISSION_BASED: import.meta.env.VITE_PERMISSION_BASED,
  DEV: import.meta.env.DEV,
};

export const env = getEnv(envVars);
