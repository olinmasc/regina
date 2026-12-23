'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Check } from 'lucide-react';
import { ButtonToProgress } from '@/components/motion';
import type { ProgressButtonStatus } from '@/components/motion';

const SERVICE_OPTIONS = [
  '1-on-1 Personal Styling',
  'Wardrobe Auditing & Capsule Wardrobe',
  'Corporate & College Workshops',
  'Online Styling & Coaching Session',
  'General Question',
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || SERVICE_OPTIONS[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    SERVICE_OPTIONS.includes(initialService) ? initialService : SERVICE_OPTIONS[0]
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] =
    useState<ProgressButtonStatus>('idle');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const param = searchParams.get('service');
    if (param && SERVICE_OPTIONS.includes(param)) {
      setService(param);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus('loading');
    setError('');
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone: phone.trim() || 'Not provided',
          service,
          preferredDate: preferredDate || 'Flexible',
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Please check your details and try again.');
        setSubmitStatus('error');
        window.setTimeout(() => setSubmitStatus('idle'), 1400);
      } else {
        setSubmitStatus('success');
        window.setTimeout(() => {
          setSubmitted(true);
          setSubmitStatus('idle');
          setName('');
          setEmail('');
          setPhone('');
          setPreferredDate('');
          setNotes('');
        }, 650);
      }
    } catch {
      setError('Could not send your message. Please try again.');
      setSubmitStatus('error');
      window.setTimeout(() => setSubmitStatus('idle'), 1400);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
          <Check className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-serif text-3xl text-ink">Message sent</h2>
        <p className="mt-2 text-base text-muted">
          Thank you for reaching out about <strong>{service}</strong>. Regina
          will get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border border-line px-6 py-2.5 text-sm font-medium text-ink hover:border-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8"
    >
      <div>
        <label htmlFor="contact-service" className="block text-sm font-medium text-ink">
          What do you need help with?
        </label>
        <select
          id="contact-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-base text-ink focus:border-accent focus:outline-none"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
          Your name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-base text-ink focus:border-accent focus:outline-none"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-base text-ink focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-ink">
            Phone (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-base text-ink focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-date" className="block text-sm font-medium text-ink">
          Preferred date (optional)
        </label>
        <input
          id="contact-date"
          type="date"
          value={preferredDate}
          onChange={(e) => setPreferredDate(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-base text-ink focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-notes" className="block text-sm font-medium text-ink">
          Message (optional)
        </label>
        <textarea
          id="contact-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-line bg-cream px-4 py-3 text-base text-ink focus:border-accent focus:outline-none"
        />
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <ButtonToProgress
        type="submit"
        status={submitStatus}
        disabled={submitting}
        idleLabel="Send request"
        loadingLabel="Sending..."
        successLabel="Sent"
        errorLabel="Try again"
        className="w-full"
      />
    </form>
  );
}
