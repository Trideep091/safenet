/** @type {import('next').NextConfig} */
const getBackendDestination = () => {
  if (process.env.BACKEND_URL) {
    const base = process.env.BACKEND_URL.replace(/\/+$/, '');
    return `${base}/api/:path*`;
  }
  if (process.env.BACKEND_API_URL) {
    const base = process.env.BACKEND_API_URL.replace(/\/+$/, '');
    return base.endsWith('/api') ? `${base}/:path*` : `${base}/api/:path*`;
  }
  return 'http://127.0.0.1:8000/api/:path*';
};

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: getBackendDestination()
      }
    ];
  }
};

export default nextConfig;
