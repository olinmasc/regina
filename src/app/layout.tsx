import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { EditorialCursorProvider } from '@/components/motion/EditorialCursor';
import { PreloaderCurtain } from '@/components/motion/PreloaderCurtain';
import { FloatingStylistPill } from '@/components/layout/FloatingStylistPill';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Regina Pinto | Image Consultant, Executive Presence Coach & Personal Stylist',
  description:
    'Style that feels like you. Personalised image consulting, silhouette architecture, corporate workshops, and interactive AI Wardrobe Stylist by Regina Pinto.',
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
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-blush text-wine/85 font-sans antialiased">
        <SmoothScrollProvider>
          <EditorialCursorProvider>
            <PreloaderCurtain />
            {children}
            <FloatingStylistPill />
          </EditorialCursorProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
