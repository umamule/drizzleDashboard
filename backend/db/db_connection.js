import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema.js";

const client = new pg.Client({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: "root",
  database: "drizzle-db",
});

await client.connect();
console.log("DB connected successfully");

const db = drizzle(client, { schema }); // ✅ REQUIRED for db.query + with

export default db;
