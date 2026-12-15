'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Award, Sparkles } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';

interface HeroEditorialProps {
  onOpenBooking: () => void;
}

export function HeroEditorial({ onOpenBooking }: HeroEditorialProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-br from-blush via-blushSoft to-dusty/85"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-12 pt-10 md:grid-cols-12 md:gap-10 md:px-10 md:pb-0 md:pt-12">
        {/* Left Editorial Typography Column */}
        <div className="order-2 pb-4 md:order-1 md:col-span-6 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="inline-flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy">
              Image Consultant · Regina Pinto
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-serif text-5xl font-light leading-[1.02] tracking-tight text-wine sm:text-6xl lg:text-[4.5rem]"
          >
            Style That
            <span className="block italic text-burgundy">Commands the Room</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35 }}
            className="mt-5 max-w-md text-sm leading-relaxed text-wine/80 md:text-base"
          >
            Personalised image consulting, silhouette architecture, and
            executive presence by Regina Pinto—to help you look polished, feel
            confident, and show up as your best self.
          </motion.p>

          {/* Dual Rounded Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.46 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton>
              <Link
                href="/stylist"
                className="group inline-flex items-center gap-2.5 rounded-full bg-burgundy px-7 py-3.5 text-xs font-medium tracking-[0.04em] text-blush shadow-md transition-colors hover:bg-wine"
              >
                <Sparkles className="h-3.5 w-3.5 text-dusty" />
                <span>Style My Wardrobe (Free AI)</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 rounded-full border border-wine/30 bg-blush/70 px-6 py-3.5 text-xs font-medium tracking-[0.04em] text-wine transition-colors hover:border-burgundy hover:bg-blush"
              >
                <span>Book a Consultation</span>
              </button>
            </MagneticButton>
          </motion.div>

          {/* Reference 3-Column Metrics Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-rose/35 pt-2"
          >
            <div className="pr-4">
              <p className="font-serif text-3xl font-normal text-wine md:text-4xl">
                200+
              </p>
              <p className="mt-1 text-[11px] text-wine/70">
                Clients &amp; Leaders Styled
              </p>
            </div>
            <div className="px-4 sm:px-6">
              <p className="font-serif text-3xl font-normal text-wine md:text-4xl">
                50+
              </p>
              <p className="mt-1 text-[11px] text-wine/70">
                Corporate Workshops
              </p>
            </div>
            <div className="pl-4 sm:pl-6">
              <p className="font-serif text-3xl font-normal text-wine md:text-4xl">
                98%
              </p>
              <p className="mt-1 text-[11px] text-wine/70">
                Client Confidence
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Signature Arched Editorial Portrait Frame */}
        <div className="order-1 flex justify-center md:order-2 md:col-span-6 md:items-end md:justify-end">
          <div className="relative w-full max-w-[430px] pt-4">
            {/* Burgundy Architectural Arch Backdrop */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-6 top-0 rounded-t-[240px] bg-burgundy/90 shadow-inner"
            />

            {/* Portrait Arch */}
            <div className="relative ml-5 overflow-hidden rounded-t-[230px] border border-dusty/70 bg-blushSoft shadow-xl">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <motion.img
                  src="/images/regina-hero.jpg"
                  alt="Regina Pinto — Certified Image Consultant & Personal Stylist"
                  style={{ y: imageY }}
                  initial={{ scale: 1.07 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine/40 via-transparent to-transparent" />

              {/* Floating Credential Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.55 }}
                className="absolute bottom-4 left-4 right-4 rounded-2xl border border-dusty bg-blush/95 px-4 py-3 text-wine shadow-lg backdrop-blur-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-burgundy text-blush">
                    <Award className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                      Regina Pinto Atelier
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-wine">
                      Certified Image Consultant • Corporate &amp; Personal Stylist
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
