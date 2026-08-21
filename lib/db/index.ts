import "server-only";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "@/db/schema";

const globalForDb = globalThis as unknown as {
  pool?: mysql.Pool;
};

function createPool() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not configured.");

  return mysql.createPool({
    uri: url,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT ?? 5),
    waitForConnections: true,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
  });
}

const pool = globalForDb.pool ?? createPool();
if (process.env.NODE_ENV !== "production") globalForDb.pool = pool;

export const db = drizzle(pool, { schema, mode: "default" });
