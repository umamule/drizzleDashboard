import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./db/schema.js",
  out: "./drizzle",
  dialect: "postgresql",

  dbCredentials: {
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "root",
    database: "drizzle-db",
    ssl: false, // set false for local postgres
  },
});
