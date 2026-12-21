import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for Hostinger shared hosting: `npm run build` writes plain
  // HTML/CSS/JS to /out, which you upload to public_html.
  output: 'export',
  trailingSlash: true,
  // Image optimisation needs a Node server, which shared hosting doesn't have.
  images: { unoptimized: true },
  // This folder is its own app; don't let lockfiles in parent folders confuse Next.js.
  outputFileTracingRoot: path.dirname(fileURLToPath(import.meta.url)),
};

export default nextConfig;
