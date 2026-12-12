import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { Agent } from "undici";
import * as schema from "./schema";

let database: ReturnType<typeof createDatabase> | undefined;

function createDatabase() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is required for Neon user synchronization.");
  // Some local networks time out when Node selects an IPv6 route to Neon.
  // Scope the workaround to this database client, not global fetch or DNS.
  const options = process.env.NEON_FORCE_IPV4 === "true"
    ? { fetchOptions: { dispatcher: new Agent({ connect: { family: 4 } }) } }
    : undefined;
  return drizzle(neon(url, options), { schema });
}

// Lazy initialization keeps public routes and builds independent of the DB.
export function getDatabase() {
  return database ??= createDatabase();
}
