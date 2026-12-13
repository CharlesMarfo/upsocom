import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;

const globalForDb = globalThis as unknown as {
  pool: Pool | undefined;
};

function createDb() {
  if (!connectionString) {
    // Allow Next.js build/prerender to import modules without a live DB.
    // Runtime queries will fail until DATABASE_URL is configured.
    return drizzle(
      new Pool({
        connectionString: "postgresql://postgres:postgres@127.0.0.1:5432/postgres",
      }),
      { schema }
    );
  }

  const pool =
    globalForDb.pool ??
    new Pool({
      connectionString,
    });

  if (process.env.NODE_ENV !== "production") {
    globalForDb.pool = pool;
  }

  return drizzle(pool, { schema });
}

export const db = createDb();

export type Database = typeof db;
