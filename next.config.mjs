import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  // Static export for the build (GitHub Pages). The dev server runs without it so unknown paths
  // show the 404 page there too (in export mode dev throws for paths generateStaticParams lacks).
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
  basePath: "",
  assetPrefix: "",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  outputFileTracingRoot: __dirname,
};

export default nextConfig;