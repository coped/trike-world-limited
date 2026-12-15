import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images stay on the existing S3 bucket and are served as plain <img> tags,
  // exactly as the Rails views did, so the image optimizer is not needed.
  images: { unoptimized: true },
  // Bulma 1.0.4 still uses Sass syntax that newer Dart Sass releases flag as
  // deprecated. Those warnings are Bulma's to fix, so keep them out of the build log.
  sassOptions: { quietDeps: true },
};

export default nextConfig;
