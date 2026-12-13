/**
 * Creates the initial admin user from the ADMIN_EMAIL / ADMIN_PASSWORD env vars.
 *
 * Run with:  npm run db:seed
 * Always change the password after first login.
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvFile(file: string) {
  const path = resolve(process.cwd(), file);
  if (!existsSync(path)) return;
  const content = readFileSync(path, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let value = trimmed.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

loadEnvFile(".env.local");
loadEnvFile(".env");

async function seedAdmin() {
  const { eq } = await import("drizzle-orm");
  const { db } = await import("./index");
  const { users } = await import("./schema");
  const { hashPassword } = await import("../lib/password");

  const email = process.env.ADMIN_EMAIL ?? "admin@upsocom.com";
  const password = process.env.ADMIN_PASSWORD ?? "change-me-now";

  if (password === "change-me-now") {
    console.warn("⚠  ADMIN_PASSWORD is the default 'change-me-now'. Change it before deploying.");
  }

  const [existing] = await db.select().from(users).where(eq(users.email, email)).limit(1);

  if (existing) {
    await db
      .update(users)
      .set({ passwordHash: await hashPassword(password) })
      .where(eq(users.email, email));
    console.log(`✔ Updated password for ${email}`);
  } else {
    await db.insert(users).values({
      email,
      passwordHash: await hashPassword(password),
      name: "Site Admin",
    });
    console.log(`✔ Created admin user ${email}`);
  }
}

seedAdmin()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
