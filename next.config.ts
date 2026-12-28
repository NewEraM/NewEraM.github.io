import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Gera HTML, CSS e JS estáticos na pasta /out para o GitHub Pages.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
