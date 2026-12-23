import React, { Suspense } from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
      <h1 className="font-serif text-4xl font-medium text-ink sm:text-5xl">
        Let&apos;s plan your session
      </h1>
      <p className="mt-2 text-base text-muted">
        Share your styling needs or your team&apos;s goals and Regina will
        tailor the session to you.
      </p>

      {/* Direct contact details from Regina Pinto's official profile */}
      <div className="mt-7 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface p-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-accent">
            <Phone className="h-3.5 w-3.5" />
            <span>Phone / WhatsApp</span>
          </div>
          <a
            href="tel:+918976292025"
            className="mt-2 block text-sm font-medium text-ink hover:text-accent"
          >
            +91 8976292025
          </a>
          <a
            href="https://wa.me/918976292025?text=Hi%20Regina%2C%20I%27d%20like%20to%20enquire%20about%20a%20styling%20session%20or%20workshop."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accentDark"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Message on WhatsApp</span>
          </a>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-accent">
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </div>
          <a
            href="mailto:regina.imgc@gmail.com"
            className="mt-2 block break-all text-sm font-medium text-ink hover:text-accent"
          >
            regina.imgc@gmail.com
          </a>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-accent">
            <MapPin className="h-3.5 w-3.5" />
            <span>Location</span>
          </div>
          <p className="mt-2 text-sm font-medium text-ink">
            Mumbai, Maharashtra
          </p>
          <p className="mt-0.5 text-xs text-muted">
            Online &amp; in-person training
          </p>
        </div>
      </div>

      <div className="mt-8">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-line bg-surface p-8 text-sm text-muted">
              Loading form...
            </div>
          }
        >
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
