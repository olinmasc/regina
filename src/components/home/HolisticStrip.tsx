'use client';

import React from 'react';
import Link from 'next/link';
import { Droplet, Gem, LayoutGrid, Shirt } from 'lucide-react';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';

const PILLARS = [
  {
    icon: Shirt,
    title: 'Personal Styling',
    description: 'Curated looks that reflect your personality & silhouette.',
    href: '#services',
  },
  {
    icon: Droplet,
    title: 'Colour & Proportion',
    description: 'Discover palettes & tailoring cuts that make you glow.',
    href: '/stylist',
  },
  {
    icon: LayoutGrid,
    title: 'Wardrobe Consulting',
    description: 'Build a versatile, confidence-boosting capsule wardrobe.',
    href: '#services',
  },
  {
    icon: Gem,
    title: 'Image Transformation',
    description: 'Command boardrooms, keynotes & first impressions.',
    href: '#sessions',
  },
];

export function HolisticStrip() {
  const { scrollToTarget } = useSmoothScroll();

  return (
    <section className="border-y border-dusty bg-blushSoft">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
        {/* Left Feature Cell */}
        <div className="border-b border-dusty bg-dusty/50 px-6 py-8 md:px-10 md:py-10 lg:col-span-4 lg:border-b-0 lg:border-r">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-burgundy">
            Services
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal leading-tight text-wine md:text-4xl">
            A Holistic Approach
            <span className="block">to Your Image</span>
          </h2>
        </div>

        {/* Right 4 Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:divide-x lg:divide-dusty">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const isHash = pillar.href.startsWith('#');
            const cardContent = (
              <div className="group flex h-full flex-col justify-between border-b border-dusty/70 px-6 py-7 transition-colors hover:bg-blush/60 sm:border-b-0">
                <div>
                  <Icon
                    strokeWidth={1.35}
                    className="h-6 w-6 text-burgundy transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <h3 className="mt-4 text-sm font-semibold text-wine">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-wine/75">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );

            return isHash ? (
              <button
                key={pillar.title}
                type="button"
                onClick={() => scrollToTarget(pillar.href)}
                className="text-left"
              >
                {cardContent}
              </button>
            ) : (
              <Link key={pillar.title} href={pillar.href} className="block">
                {cardContent}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
