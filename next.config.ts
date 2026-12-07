import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  allowedDevOrigins: [
    "192.168.1.75",
    "192.168.1.131",
  ],

  images: {
    // Las imágenes de /public ya están en WebP y a tamaño web, así que
    // se sirven tal cual. Evita depender de la cuota de optimización de
    // Vercel: al agotarse, /_next/image responde 402 y la foto no carga.
    unoptimized: true,

    formats: [
      "image/avif",
      "image/webp",
    ],

    qualities: [
      100,
      75,
      50,
      25,
      10,
      5,
      80,
    ],
  },
};

export default nextConfig;