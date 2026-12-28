/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Case studies moved from /projects to /work.
      { source: "/projects", destination: "/work", statusCode: 301 },
      { source: "/projects/:slug", destination: "/work/:slug", statusCode: 301 },
    ];
  },
};

export default nextConfig;
