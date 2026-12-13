import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySessionToken } from "@/lib/session";
import { ADMIN_LOGIN_PATH, ADMIN_PATH } from "@/lib/admin-path";

export async function proxy(request: NextRequest) {
  const isAdmin = await isAdminRequest(request);

  if (isAdmin) {
    const hasSession = await verifySessionToken(request.cookies.get("upsocom_session")?.value);
    if (!hasSession) {
      const loginUrl = new URL(ADMIN_LOGIN_PATH, request.url);
      if (request.nextUrl.pathname !== ADMIN_LOGIN_PATH) {
        loginUrl.searchParams.set("next", request.nextUrl.pathname);
      }
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

async function isAdminRequest(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  return pathname.startsWith(ADMIN_PATH) && !pathname.startsWith(ADMIN_LOGIN_PATH);
}

export const config = {
  // Don't match static assets or API routes.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.svg$).*)"],
};
