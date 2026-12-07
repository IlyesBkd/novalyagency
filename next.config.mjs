// Commentaire de test pour le deploiement de previsualisation Vercel.
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
    unoptimized: true,
  },
};

export default nextConfig;
