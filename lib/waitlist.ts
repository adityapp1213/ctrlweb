"use server";

import { neon } from "@neondatabase/serverless";

export async function joinWaitlist(_previous: string, data: FormData) {
  const value = data.get("email");
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Enter a valid email address.";
  }

  try {
    const sql = neon(process.env.DATABASE_URL!);
    await sql`INSERT INTO atom_private.waitlist (email) VALUES (${email})
              ON CONFLICT (email) DO NOTHING`;
    return "Joined";
  } catch {
    return "We couldn’t save your email. Please try again.";
  }
}
