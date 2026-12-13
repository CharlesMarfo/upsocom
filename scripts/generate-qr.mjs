import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";

const origin = (
  process.env.QR_URL ??
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://upsocom.vercel.app"
)
  .trim()
  .replace(/\/+$/, "");

// QR_URL is a full target; the site URL needs the stable /qr path appended.
const target = process.env.QR_URL ? origin : `${origin}/qr`;

try {
  const url = new URL(target);
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("Not http(s)");
} catch {
  console.error(`Invalid QR target: ${target}. Use an absolute http(s) URL.`);
  process.exit(1);
}

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
await mkdir(publicDir, { recursive: true });

const options = {
  errorCorrectionLevel: "H",
  margin: 4,
  color: { dark: "#000000", light: "#ffffff" },
};

const svgPath = join(publicDir, "qr-upsocom.svg");
const pngPath = join(publicDir, "qr-upsocom.png");

await QRCode.toFile(svgPath, target, { ...options, type: "svg" });
await QRCode.toFile(pngPath, target, { ...options, type: "png", width: 1024 });

console.log(`✔ QR for ${target}`);
console.log(`  ${svgPath}`);
console.log(`  ${pngPath}`);
