import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      // 13-nov-2026 (Cloudflare): www va al dominio sin www con 308, igual que hacía Vercel.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.exilus.pe" }],
        destination: "https://exilus.pe/:path*",
        permanent: true,
      },
      // /servicios ya no es una página: redirige a la sección del home
      {
        source: "/servicios",
        destination: "/#servicios",
        permanent: true,
      },
      // Slugs antiguos → nuevas categorías (preserva SEO de URLs viejas)
      {
        source: "/servicios/manga-gastrica",
        destination: "/servicios/cirugia-bariatrica#manga-gastrica",
        permanent: true,
      },
      {
        source: "/servicios/bypass-gastrico",
        destination: "/servicios/cirugia-bariatrica#bypass-gastrico",
        permanent: true,
      },
      {
        source: "/servicios/cirugia-revisional",
        destination: "/servicios/cirugia-bariatrica#cirugia-revisional",
        permanent: true,
      },
      {
        source: "/servicios/balon-intragastrico",
        destination: "/servicios/manejo-obesidad#balon-intragastrico",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
