import { env } from "@/env";

const isTesting = env.VITE_TESTING;
const permissionBased = env.VITE_PERMISSION_BASED;
const devMode = env.DEV;
const globalDateInputFormat = "dd-MM-yyyy";
const globalDateDisplayFormat = "dd-MM-yyyy";
const testUsername = isTesting ? "shreeji" : "";
const testPassword = isTesting ? "1234" : "";

export {
  testUsername,
  testPassword,
  isTesting,
  permissionBased,
  devMode,
  globalDateDisplayFormat,
  globalDateInputFormat,
};
