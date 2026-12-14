"use server";

import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

export async function joinWaitlist(data: FormData) {
  const email = String(data.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Invalid email";
  }

  const directory = join(process.cwd(), ".waitlist");
  const id = createHash("sha256").update(email).digest("hex");
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(join(directory, id + ".json"), JSON.stringify({
      email, joinedAt: new Date().toISOString(),
    }), { flag: "wx", mode: 0o600 });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") return "Try again";
  }
  return "Joined";
}
