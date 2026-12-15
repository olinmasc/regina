'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Mail, MessageCircle, X } from 'lucide-react';
import { BESPOKE_SERVICES } from './ServicesSection';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';

interface BookingDrawerProps {
  open: boolean;
  initialService: string;
  initialNotes?: string;
  onClose: () => void;
}

export function BookingDrawer({
  open,
  initialService,
  initialNotes = '',
  onClose,
}: BookingDrawerProps) {
  const { stopScroll, startScroll } = useSmoothScroll();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    initialService || BESPOKE_SERVICES[0].title
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState(initialNotes);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (initialNotes !== undefined) setNotes(initialNotes);
  }, [initialNotes]);

  useEffect(() => {
    if (open) {
      stopScroll();
      setSubmitted(false);
      setError('');
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [open, stopScroll, startScroll]);

  const { whatsappHref, mailtoHref } = useMemo(() => {
    const clientName = name.trim() || 'Prospective Client';
    const summary = `Hello Regina Pinto Atelier, I am ${clientName} and would like to inquire about "${service}". Preferred date: ${
      preferredDate || 'Flexible'
    }.${notes ? ` Notes: ${notes}` : ''}`;

    return {
      whatsappHref: `https://wa.me/?text=${encodeURIComponent(summary)}`,
      mailtoHref: `mailto:atelier@reginapinto.com?subject=${encodeURIComponent(
        `Consultation Inquiry — ${service}`
      )}&body=${encodeURIComponent(summary)}`,
    };
  }, [name, service, preferredDate, notes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          service,
          preferredDate: preferredDate || 'Flexible',
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Please check your details.');
      } else {
        setSubmitted(true);
        setName('');
        setEmail('');
        setPhone('');
        setPreferredDate('');
        setNotes('');
      }
    } catch {
      setError('Network error while submitting request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-wine/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-dusty bg-blush p-7 md:p-9"
          >
            <div>
              <div className="flex items-start justify-between border-b border-dusty pb-5">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-burgundy">
                    Private &amp; Corporate Concierge
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-light text-wine">
                    Book Regina Pinto
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close booking drawer"
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-dusty text-wine hover:border-burgundy"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-dusty bg-blushSoft p-7 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-burgundy text-blush">
                    <Check className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-serif text-2xl text-wine">
                    Inquiry Received
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-wine/80">
                    Regina’s atelier team has recorded your request for{' '}
                    <span className="font-medium text-wine">{service}</span>{' '}
                    and will reach out within 24 hours.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-dusty bg-blush py-2.5 text-[10px] uppercase tracking-[0.16em] text-wine hover:border-burgundy"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-burgundy" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-dusty bg-blush py-2.5 text-[10px] uppercase tracking-[0.16em] text-wine hover:border-burgundy"
                    >
                      <Mail className="h-3.5 w-3.5 text-burgundy" />
                      <span>Email</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-4 w-full rounded-full bg-wine py-3 text-xs uppercase tracking-[0.18em] text-blush"
                  >
                    Return to Portfolio
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-wine/75">
                      Service
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-dusty bg-blushSoft px-3.5 py-2.5 text-sm text-wine focus:border-burgundy focus:outline-none"
                    >
                      {BESPOKE_SERVICES.map((s) => (
                        <option key={s.number} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-wine/75">
                      Full Name / Organization
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Meera Singhania"
                      className="mt-1.5 w-full rounded-xl border border-dusty bg-blushSoft px-3.5 py-2.5 text-sm text-wine placeholder:text-rose focus:border-burgundy focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.22em] text-wine/75">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="meera@domain.com"
                        className="mt-1.5 w-full rounded-xl border border-dusty bg-blushSoft px-3.5 py-2.5 text-sm text-wine placeholder:text-rose focus:border-burgundy focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.22em] text-wine/75">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98201 00000"
                        className="mt-1.5 w-full rounded-xl border border-dusty bg-blushSoft px-3.5 py-2.5 text-sm text-wine placeholder:text-rose focus:border-burgundy focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-wine/75">
                      Preferred Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-dusty bg-blushSoft px-3.5 py-2.5 text-sm text-wine focus:border-burgundy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-wine/75">
                      Wardrobe / Workshop Goals
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share team size, upcoming keynote dates, or personal styling goals..."
                      className="mt-1.5 w-full rounded-xl border border-dusty bg-blushSoft px-3.5 py-2.5 text-sm text-wine placeholder:text-rose focus:border-burgundy focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-xs text-red-700">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-burgundy py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-blush transition-colors hover:bg-wine disabled:opacity-60"
                  >
                    {submitting
                      ? 'Submitting to Atelier...'
                      : 'Confirm Consultation Request'}
                  </button>

                  {/* Pre-Filled Instant WhatsApp / Email Inquiry */}
                  <div className="border-t border-dusty pt-4">
                    <p className="text-center text-[10px] uppercase tracking-[0.2em] text-wine/70">
                      Or Inquire Instantly Via
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-dusty bg-blushSoft py-2.5 text-[10px] uppercase tracking-[0.16em] text-wine transition-colors hover:border-burgundy"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-burgundy" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-dusty bg-blushSoft py-2.5 text-[10px] uppercase tracking-[0.16em] text-wine transition-colors hover:border-burgundy"
                      >
                        <Mail className="h-3.5 w-3.5 text-burgundy" />
                        <span>Pre-Fill Email</span>
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>

            <p className="mt-8 border-t border-dusty pt-4 text-[10px] uppercase tracking-[0.2em] text-rose">
              Confidentiality guaranteed for all private &amp; corporate clients.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
