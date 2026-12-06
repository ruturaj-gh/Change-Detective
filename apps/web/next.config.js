/** @type {import('next').NextConfig} */
const apiUrl = process.env.API_INTERNAL_HOSTPORT
  ? `http://${process.env.API_INTERNAL_HOSTPORT}`
  : process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:3001";

const nextConfig = {
  // Use Render's private API address when deployed; otherwise use the local API.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/api/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;

