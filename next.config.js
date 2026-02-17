/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@mui/material/styles': require.resolve('@mui/material'),
    };
    return config;
  },
};

module.exports = nextConfig;
