import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifySessionToken } from "@/lib/session";
import { ADMIN_LOGIN_PATH } from "@/lib/admin-path";

/** Defense-in-depth: proxy.ts already guards the admin route, but re-check server-side too. */
export async function requireAdmin(): Promise<{ email: string }> {
  const session = await verifySessionToken((await cookies()).get("upsocom_session")?.value);
  if (!session) redirect(ADMIN_LOGIN_PATH);
  return session;
}
