import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Component/function-level caching with `use cache`, `cacheLife`, and
  // `cacheTag`. See lib/*.ts for the cached data readers.
  cacheComponents: true,
};

export default nextConfig;
