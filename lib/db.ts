import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@/drizzle/schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.warn(
    "[db] DATABASE_URL is not set — database queries will not work."
  );
}

const client = connectionString
  ? postgres(connectionString, { prepare: false })
  : postgres("postgresql://localhost:5432/placeholder", { prepare: false });

export const db = drizzle(client, { schema });
