'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';

export interface BespokeServiceItem {
  number: string;
  title: string;
  tagline: string;
  duration: string;
  investment: string;
  imageUrl: string;
  description: string;
  deliverables: string[];
}

export const BESPOKE_SERVICES: BespokeServiceItem[] = [
  {
    number: '01',
    title: '1-on-1 Personal Styling & Silhouette Makeover',
    tagline:
      'Private wardrobe architecture tailored to body proportions, leadership goals & personal authenticity.',
    duration: 'Half-Day Atelier Session + Lookbook',
    investment: 'From ₹45,000',
    imageUrl: '/images/look-editorial-1.jpg',
    description:
      'An intimate, comprehensive styling transformation. Regina evaluates your body architecture, undertone, and daily calendar to curate bespoke wardrobe formulas that project effortless poise in every room.',
    deliverables: [
      'Complete Silhouette & Fit Blueprint + Colour Harmony Dossier',
      'Curated Designer & Luxury High-Street Sourcing Pulls',
      'Photographed Digital Lookbook of 15+ Outfit Formulas',
    ],
  },
  {
    number: '02',
    title: 'Closet Detox & Capsule Wardrobe Curation',
    tagline:
      'Eliminate decision fatigue and unlock 30+ cohesive looks from pieces already hanging in your wardrobe.',
    duration: 'Full-Day In-Home Wardrobe Audit',
    investment: 'From ₹38,000',
    imageUrl: '/images/demo-blazer.jpg',
    description:
      'Before purchasing a single new garment, Regina audits every rail in your closet—identifying tailoring adjustments, archive edits, and high-leverage capsule gaps so dressing takes under five minutes.',
    deliverables: [
      'Piece-by-Piece Keep, Tailor & Archive Evaluation',
      'Work-to-Evening Capsule Reorganization & Travel Edit',
      'Targeted Gap-Shopping List with Direct Shoppable Links',
    ],
  },
  {
    number: '03',
    title: 'Corporate Executive Presence & First Impressions Workshop',
    tagline:
      'Interactive keynotes and image management labs for corporate leadership teams & universities.',
    duration: '90-Min Keynote or Half-Day Team Lab',
    investment: 'Custom Corporate Retainer',
    imageUrl: '/images/sessions/auditorium-keynote.jpg',
    description:
      'Designed for client-facing teams, corporate cohorts, and MBA/postgraduate leaders. Combines nonverbal communication, dressing for authority, grooming discipline, and the science of good first impressions.',
    deliverables: [
      'Customized Executive Presence & Dress-Code Playbook',
      'Live Proportion, Grooming & Nonverbal Posture Demonstrations',
      'Interactive Q&A + Individual Image Coaching Clinic',
    ],
  },
  {
    number: '04',
    title: 'Virtual Image Consultation (Worldwide via Zoom/Meet)',
    tagline:
      'Global 1-on-1 image coaching and digital wardrobe curation from anywhere in the world.',
    duration: '90-Minute Video Atelier + Digital Edit',
    investment: 'From ₹24,000',
    imageUrl: '/images/sessions/first-impressions-talk.jpg',
    description:
      'Work directly with Regina from Mumbai, London, Dubai, Singapore, or New York. Includes a pre-session wardrobe & body-architecture diagnostic followed by a live video coaching session and shoppable style board.',
    deliverables: [
      'Live 1-on-1 Proportion, Colour & Presence Video Session',
      'Custom 12-Look Interactive Digital Capsule Board',
      '14-Day WhatsApp Atelier Fit & Styling Concierge',
    ],
  },
];

interface ServicesSectionProps {
  onBookService: (serviceTitle: string, prefillNote?: string) => void;
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="services"
      className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28"
    >
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy">
            Private &amp; Corporate Engagements
          </p>
          <h2 className="mt-2 font-serif text-4xl font-light text-wine md:text-5xl">
            Bespoke <span className="italic">Services</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-wine/75">
            Every engagement aligns internal capability with outward polish—whether
            you are stepping onto a keynote stage or rebuilding your everyday
            capsule.
          </p>
        </div>

        <div className="md:col-span-8">
          <div className="border-t border-dusty">
            {BESPOKE_SERVICES.map((service, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={service.number}
                  className="border-b border-dusty py-6 transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-serif text-lg text-burgundy">
                        {service.number}
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl font-normal text-wine md:text-3xl">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-sm text-wine/75">
                          {service.tagline}
                        </p>
                      </div>
                    </div>

                    <span className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-dusty bg-blushSoft text-wine">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 grid gap-6 pl-0 md:grid-cols-12 md:pl-10">
                          <div className="md:col-span-7">
                            <p className="text-sm leading-relaxed text-wine/85">
                              {service.description}
                            </p>
                            <ul className="mt-4 space-y-2">
                              {service.deliverables.map((del) => (
                                <li
                                  key={del}
                                  className="flex items-start gap-2.5 text-xs text-wine/80"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-burgundy" />
                                  <span>{del}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-col justify-between rounded-2xl border border-dusty bg-blushSoft p-5 md:col-span-5">
                            <div>
                              <div className="mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl border border-dusty bg-blush">
                                <img
                                  src={service.imageUrl}
                                  alt={service.title}
                                  className="h-full w-full object-cover object-top"
                                />
                              </div>
                              <p className="text-[10px] uppercase tracking-[0.22em] text-rose">
                                Engagement Scope
                              </p>
                              <p className="mt-1 font-serif text-lg text-wine">
                                {service.duration}
                              </p>
                              <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-rose">
                                Investment
                              </p>
                              <p className="mt-1 font-serif text-xl text-burgundy">
                                {service.investment}
                              </p>
                            </div>

                            <div className="mt-5">
                              <MagneticButton className="w-full">
                                <button
                                  type="button"
                                  onClick={() => onBookService(service.title)}
                                  className="flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-blush transition-colors hover:bg-wine"
                                >
                                  <span>Book This Service</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </button>
                              </MagneticButton>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
