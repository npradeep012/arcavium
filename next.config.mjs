/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export -> out/. Works on any GoDaddy hosting plan (upload out/ to public_html).
  // To run as a dynamic Node.js app later (API routes, server rendering), remove `output`
  // and deploy with `next build && next start`.
  output: 'export',
  trailingSlash: true, // /about-us/ -> out/about-us/index.html (clean URLs on Apache)
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
