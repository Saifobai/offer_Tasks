import { Client, Account, Databases } from "appwrite";

/**
 * Safely get environment variables.
 * In Vite/Remix, the browser can't see "process.env" without crashing.
 */
const getEnv = (key: string) => {
  // 1. Try Vite's way (works in browser if prefixed)
  // 2. Try Node's way (works on server)
  // 3. Fallback to undefined
  if (typeof window === "undefined") {
    return process.env[key];
  }
  return undefined; 
};

const endpoint = getEnv("APPWRITE_ENDPOINT");
const projectId = getEnv("APPWRITE_PROJECT_ID");

// Only throw error on the server side
if (typeof window === "undefined" && (!endpoint || !projectId)) {
  throw new Error(`Missing Appwrite environment variables. Check your .env file.`);
}

export const client = new Client();

// Only configure the client if we have the values
if (endpoint && projectId) {
  client.setEndpoint(endpoint).setProject(projectId);
}

export const account = new Account(client);
export const databases = new Databases(client);