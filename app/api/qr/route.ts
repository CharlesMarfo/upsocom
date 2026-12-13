import QRCode from "qrcode";
import { siteConfig } from "@/lib/content";

const DEFAULT_TARGET = `${siteConfig.url.replace(/\/$/, "")}/qr`;
const MAX_URL_LENGTH = 2048;
const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

function isValidTarget(value: string): boolean {
  if (!value || value.length > MAX_URL_LENGTH) return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const target = (searchParams.get("url") ?? DEFAULT_TARGET).trim();
  if (!isValidTarget(target)) {
    return Response.json(
      { error: "Provide a valid absolute http(s) URL in the `url` parameter." },
      { status: 400 }
    );
  }

  const format = (searchParams.get("format") ?? "svg").toLowerCase();
  if (format !== "svg" && format !== "png") {
    return Response.json({ error: "`format` must be `svg` or `png`." }, { status: 400 });
  }

  const size = clamp(Number(searchParams.get("size") ?? 1024) || 1024, 128, 2048);
  const margin = clamp(Number(searchParams.get("margin") ?? 4) || 0, 0, 16);

  const requestedEc = (searchParams.get("ec") ?? "h").toUpperCase();
  const errorCorrectionLevel = (["L", "M", "Q", "H"].includes(requestedEc) ? requestedEc : "H") as
    "L" | "M" | "Q" | "H";

  const dark = searchParams.get("dark") ?? "#000000";
  const light = searchParams.get("light") ?? "#ffffff";
  const color = HEX_COLOR.test(dark) && HEX_COLOR.test(light) ? { dark, light } : undefined;

  const download = searchParams.get("download") === "1";
  const filename = `qr-${new URL(target).hostname.replace(/[^a-z0-9.-]/gi, "") || "code"}`;
  const disposition = download ? `attachment; filename="${filename}.${format}"` : "inline";

  const headers = {
    "Content-Type": format === "png" ? "image/png" : "image/svg+xml",
    "Content-Disposition": disposition,
    "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  };

  if (format === "png") {
    const png = await QRCode.toBuffer(target, {
      type: "png",
      width: size,
      margin,
      errorCorrectionLevel,
      color,
    });
    return new Response(new Uint8Array(png), { headers });
  }

  const svg = await QRCode.toString(target, {
    type: "svg",
    margin,
    errorCorrectionLevel,
    color,
  });
  return new Response(svg, { headers });
}
