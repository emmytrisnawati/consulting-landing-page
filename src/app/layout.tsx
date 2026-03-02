import { ReactNode } from 'react';
import { Metadata, Viewport } from 'next';
import './globals.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import Providers from './providers';
import PageBase from '@/components/layouts/PageBase';

export const metadata: Metadata = {
  title: {
    default: 'Codebase SSR',
    template: '%s | Codebase SSR'
  },
  description:
    'Standar codebase yang ditentukan untuk Frontend yang menggunakan SSR.',
  openGraph: {
    title: 'Codebase Frontend SSR',
    description:
      'Standar codebase yang ditentukan untuk Frontend yang menggunakan SSR.',
    type: 'website',
    siteName: 'Codebase Frontend SSR',
    url: ''
  },
  twitter: {
    card: 'summary',
    title: 'Codebase Frontend SSR',
    description:
      'Standar codebase yang ditentukan untuk Frontend yang menggunakan SSR.'
  },
  icons: {
    icon: '/favicon.ico'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth scroll-pt-20 md:scroll-pt-24">
      <body className="bg-white text-gray-800 font-sans">
        <Providers>
          <PageBase>{children}</PageBase>
        </Providers>
      </body>
    </html>
  );
}
