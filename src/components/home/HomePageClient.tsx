'use client';

import React, { useState } from 'react';
import { LookbookItem } from '@/types';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { KineticMarquee } from '@/components/motion/KineticMarquee';
import { HeroEditorial } from './HeroEditorial';
import { HolisticStrip } from './HolisticStrip';
import { PhilosophySection } from './PhilosophySection';
import { SessionsCarousel } from './SessionsCarousel';
import { StylistTeaserBanner } from './StylistTeaserBanner';
import { LookbookSection } from './LookbookSection';
import { ServicesSection } from './ServicesSection';
import { BookingDrawer } from './BookingDrawer';

interface HomePageClientProps {
  lookbookItems: LookbookItem[];
}

export function HomePageClient({ lookbookItems }: HomePageClientProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState(
    '1-on-1 Personal Styling & Silhouette Makeover'
  );
  const [bookingNotes, setBookingNotes] = useState('');

  const openBookingFor = (
    serviceTitle = '1-on-1 Personal Styling & Silhouette Makeover',
    prefillNote = ''
  ) => {
    setBookingService(serviceTitle);
    setBookingNotes(prefillNote);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-blush text-wine/85">
      <Navbar onOpenBooking={() => openBookingFor()} />
      <main>
        <HeroEditorial onOpenBooking={() => openBookingFor()} />
        <HolisticStrip />
        <SessionsCarousel onBookSession={openBookingFor} />
        <PhilosophySection />
        <KineticMarquee />
        <StylistTeaserBanner />
        <LookbookSection items={lookbookItems} />
        <ServicesSection onBookService={openBookingFor} />
      </main>
      <Footer />
      <BookingDrawer
        open={bookingOpen}
        initialService={bookingService}
        initialNotes={bookingNotes}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
