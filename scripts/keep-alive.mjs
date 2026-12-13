const baseUrl = process.env.RENDER_URL;

if (!baseUrl) {
  console.error("RENDER_URL is not set. Set it to your Render service URL.");
  process.exit(1);
}

const target = new URL("/api/keep-alive", baseUrl);
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 30_000);

try {
  const response = await fetch(target, {
    headers: { "user-agent": "company-website-keep-alive/1.0" },
    signal: controller.signal,
  });

  if (!response.ok) {
    throw new Error(`unexpected HTTP status ${response.status}`);
  }

  console.log(`Keep-alive ping succeeded: ${target} (${response.status})`);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Keep-alive ping failed: ${message}`);
  process.exitCode = 1;
} finally {
  clearTimeout(timeout);
}
