'use client';

import React, { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LookbookCategory, LookbookItem } from '@/types';
import { LookbookModal } from './LookbookModal';

const CATEGORIES: Array<'All' | LookbookCategory> = [
  'All',
  'Editorial',
  'Bridal & Occasion',
  'Capsule Wardrobe',
  'Street Luxury',
];

interface LookbookSectionProps {
  items: LookbookItem[];
}

export function LookbookSection({ items }: LookbookSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | LookbookCategory>('All');
  const [selectedItem, setSelectedItem] = useState<LookbookItem | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const rightColumnY = useTransform(scrollYProgress, [0, 1], [28, -32]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const leftItems = filteredItems.filter((_, idx) => idx % 2 === 0);
  const rightItems = filteredItems.filter((_, idx) => idx % 2 === 1);

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      className="border-b border-dusty bg-dusty/35 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Header & Category Filter Tabs */}
        <div className="flex flex-col justify-between gap-8 border-b border-rose/35 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy">
              Editorial &amp; Shoppable Portfolio
            </p>
            <h2 className="mt-2 font-serif text-4xl font-light text-wine md:text-5xl">
              Curated Style <span className="italic">Archive</span>
            </h2>
          </div>

          <div className="no-scrollbar flex items-center gap-6 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative whitespace-nowrap pb-2 text-xs tracking-[0.06em] transition-colors ${
                    isActive
                      ? 'font-medium text-wine'
                      : 'text-wine/70 hover:text-burgundy'
                  }`}
                >
                  {cat}
                  {isActive && (
                    <motion.span
                      layoutId="lookbook-filter-line"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-burgundy"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Staggered Masonry Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="space-y-12">
            {leftItems.map((item, idx) => (
              <LookbookCard
                key={item.id}
                item={item}
                index={idx}
                onSelect={setSelectedItem}
              />
            ))}
          </div>

          <motion.div
            style={{ y: rightColumnY }}
            className="space-y-12 md:mt-16"
          >
            {rightItems.map((item, idx) => (
              <LookbookCard
                key={item.id}
                item={item}
                index={idx + 1}
                onSelect={setSelectedItem}
              />
            ))}
          </motion.div>
        </div>
      </div>

      <LookbookModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}

function LookbookCard({
  item,
  index,
  onSelect,
}: {
  item: LookbookItem;
  index: number;
  onSelect: (item: LookbookItem) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(item)}
      className="group cursor-pointer"
    >
      <div
        className={`relative overflow-hidden rounded-2xl border border-dusty bg-blush shadow-sm ${
          item.aspectRatio === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/5]'
        }`}
      >
        <motion.img
          src={item.imageUrl}
          alt={item.title}
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine/35 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />

        {item.products && item.products.length > 0 && (
          <div className="absolute right-4 top-4 rounded-full border border-blush/40 bg-wine/85 px-3.5 py-1 text-[9px] uppercase tracking-[0.2em] text-blush backdrop-blur-sm">
            {item.products.length} Shoppable Pieces
          </div>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy">
            {item.category}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-normal text-wine transition-colors group-hover:text-burgundy">
            {item.title}
          </h3>
        </div>
        <span className="text-xs font-medium tracking-[0.04em] text-burgundy underline-offset-4 group-hover:underline">
          View Breakdown →
        </span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-wine/75">{item.summary}</p>
    </motion.article>
  );
}
