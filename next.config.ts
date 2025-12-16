import type { NextConfig } from "next";

// Use Docker service name in container, localhost for local dev
const apiHost = process.env.API_HOST || "localhost";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `http://${apiHost}:8080/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
