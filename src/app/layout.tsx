import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://neweram.github.io'),
  title: 'Guilherme Muniz | Desenvolvedor Full Stack',
  description:
    'Portfólio de Guilherme Muniz, desenvolvedor Full Stack: aplicações web, interfaces com React, APIs, integração de dados e projetos de software.',
  applicationName: 'Guilherme Muniz — Portfólio',
  authors: [{ name: 'Guilherme Muniz', url: 'https://github.com/NewEraM' }],
  openGraph: {
    title: 'Guilherme Muniz | Desenvolvedor Full Stack',
    description: 'Projetos Full Stack, interfaces web, APIs, segurança, bancos de dados e integrações.',
    url: 'https://neweram.github.io',
    siteName: 'Guilherme Muniz — Portfólio',
    locale: 'pt_BR',
    type: 'website',
    images: ['/images/guilherme-muniz.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guilherme Muniz | Desenvolvedor Full Stack',
    description: 'Projetos Full Stack, interfaces web, APIs, segurança, bancos de dados e integrações.',
    images: ['/images/guilherme-muniz.webp'],
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0b0d',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
