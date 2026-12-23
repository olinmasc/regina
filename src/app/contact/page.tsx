import React, { Suspense } from 'react';
import { ContactForm } from '@/components/contact/ContactForm';

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6 md:py-14">
      <h1 className="font-serif text-4xl font-medium text-ink sm:text-5xl">
        Contact
      </h1>
      <p className="mt-2 text-base text-muted">
        Send a quick message to book a styling session or ask about workshops.
      </p>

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
