'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Layers, ScanLine, Sparkles } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';

export function StylistTeaserBanner() {
  return (
    <section className="border-y border-burgundy/40 bg-wine text-blush">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-12 md:px-10 md:py-24">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose/50 bg-burgundy/40 px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] text-dusty">
            <Sparkles className="h-3 w-3 text-dusty" />
            <span>Interactive AI Body-Type &amp; Wardrobe Studio</span>
          </div>

          <h2 className="mt-6 font-serif text-4xl font-light leading-tight text-blush md:text-5xl">
            Experience Regina’s{' '}
            <span className="italic text-dusty">AI Personal Stylist</span> On
            Your Own Closet
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-dusty/85 md:text-base">
            Analyze your body architecture, upload snapshots of garments you
            already own, and let our digital atelier strip cluttered backgrounds
            into clean editorial flat-lays—returning 3 complete looks with
            Image Consultant styling tweaks and capsule gap picks.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-burgundy/50 bg-burgundy/25 p-4">
              <ScanLine className="h-4 w-4 text-dusty" />
              <p className="mt-2.5 text-xs font-medium uppercase tracking-[0.14em] text-blush">
                Silhouette Blueprint
              </p>
              <p className="mt-1 text-xs text-dusty/80">
                5 body architectures + 30s proportion quiz
              </p>
            </div>
            <div className="rounded-xl border border-burgundy/50 bg-burgundy/25 p-4">
              <Layers className="h-4 w-4 text-dusty" />
              <p className="mt-2.5 text-xs font-medium uppercase tracking-[0.14em] text-blush">
                WASM Cutout Studio
              </p>
              <p className="mt-1 text-xs text-dusty/80">
                Clean flat-lay cutouts directly in your browser
              </p>
            </div>
            <div className="rounded-xl border border-burgundy/50 bg-burgundy/25 p-4">
              <Sparkles className="h-4 w-4 text-dusty" />
              <p className="mt-2.5 text-xs font-medium uppercase tracking-[0.14em] text-blush">
                Regina’s Edit Picks
              </p>
              <p className="mt-1 text-xs text-dusty/80">
                Missing capsule staples matched to your frame
              </p>
            </div>
          </div>

          <div className="mt-9">
            <MagneticButton>
              <Link
                href="/stylist"
                className="inline-flex items-center gap-2.5 rounded-full bg-burgundy px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-blush shadow-md transition-colors hover:bg-dusty hover:text-wine"
              >
                <span>Style My Wardrobe (Free AI)</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* Right Preview Card */}
        <div className="md:col-span-5">
          <div className="relative rounded-2xl border border-burgundy/50 bg-burgundy/25 p-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="aspect-square overflow-hidden rounded-xl bg-blush p-3">
                <img
                  src="/images/demo-blazer.jpg"
                  alt="Camel Structured Blazer Flat-Lay"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-xl bg-blush p-3">
                <img
                  src="/images/demo-silk-camisole.jpg"
                  alt="Ivory Silk Camisole Flat-Lay"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-xl bg-blush p-3">
                <img
                  src="/images/demo-pleated-trousers.jpg"
                  alt="Charcoal Pleated Trousers Flat-Lay"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-xl bg-blush p-3">
                <img
                  src="/images/prod-slingback-heels.jpg"
                  alt="Pointed Slingback Heels"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-burgundy/40 pt-4 text-[10px] uppercase tracking-[0.22em] text-dusty">
              <span>Try Demo Closet in 1 Click</span>
              <Link href="/stylist" className="text-blush hover:underline">
                Open Studio →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
