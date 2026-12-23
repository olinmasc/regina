import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { PreloaderCurtain, SmoothScrollProvider } from '@/components/motion';

export const metadata: Metadata = {
  title: 'Regina Pinto | Personal Styling & Image Workshops',
  description:
    'Personal styling, wardrobe help, and image workshops by Regina Pinto.',
  icons: {
    icon: '/images/regina-logo.png',
    apple: '/images/regina-logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-cream text-ink font-sans antialiased">
        <SmoothScrollProvider>
          <PreloaderCurtain />
          <Navbar />
          <main className="flex-1">{children}</main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
