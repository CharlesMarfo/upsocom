import { NextResponse } from "next/server";

export function GET(request: Request) {
  const destination = new URL("/", request.url);
  destination.searchParams.set("utm_source", "qr");
  destination.searchParams.set("utm_medium", "print");
  return NextResponse.redirect(destination, 302);
}
