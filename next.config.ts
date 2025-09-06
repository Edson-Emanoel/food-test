// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // aceita qualquer domínio
      },
      {
        protocol: 'http',
        hostname: '**', // se quiser liberar http também
      },
    ],
  },
};

module.exports = nextConfig;