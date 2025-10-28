import { Analytics } from '@vercel/analytics/react';
import type { Metadata } from 'next';
import { Cairo, Rubik } from 'next/font/google';
import './globals.css';

const rubik = Rubik({
  variable: '--font-rubik',
  subsets: ['latin'],
  display: 'swap',
});

const cairo = Cairo({
  variable: '--font-cairo',
  subsets: ['latin'],
  display: 'swap',
});

const siteUrl = 'https://leobrizolladev.com.br';
const siteTitle = 'Leonardo Brizolla — Desenvolvedor Front-end';
const siteDescription =
  'Portfólio e currículo de Leonardo Brizolla, desenvolvedor front-end especializado em React/Next.js e qualidade contínua.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s · Leonardo Brizolla',
  },
  description: siteDescription,
  keywords: [
    'Leonardo Brizolla',
    'Front-end',
    'Next.js',
    'React',
    'Desenvolvedor front-end',
    'Portfólio dev',
    'Currículo React',
  ],
  authors: [{ name: 'Leonardo Brizolla', url: siteUrl }],
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: 'Leonardo Brizolla',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@leobrizolladev',
    creator: '@leobrizolladev',
    title: siteTitle,
    description: siteDescription,
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${rubik.variable} ${cairo.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
