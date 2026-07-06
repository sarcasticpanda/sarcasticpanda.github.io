/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export for GitHub Pages (no server runtime).
  output: 'export',
  // Custom domain (lunarpanda.me) serves from root, so no basePath needed.
  images: {
    // next/image optimization is unavailable on static export.
    unoptimized: true,
  },
  // Emit /route/index.html so directory-style URLs resolve on static hosting.
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
