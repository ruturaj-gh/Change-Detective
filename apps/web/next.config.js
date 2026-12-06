/** @type {import('next').NextConfig} */
function withHttpProtocol(value) {
  return /^https?:\/\//i.test(value) ? value : `http://${value}`;
}

const internalHostPort = process.env.API_INTERNAL_HOSTPORT?.trim();
const publicApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
const apiUrl = internalHostPort
  ? withHttpProtocol(internalHostPort)
  : publicApiUrl
    ? withHttpProtocol(publicApiUrl)
    : "http://127.0.0.1:3001";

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

