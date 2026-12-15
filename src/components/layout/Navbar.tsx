'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Sparkles, X } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';

interface NavbarProps {
  onOpenBooking?: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Workshops', href: '/#sessions' },
    { label: 'Archive', href: '/#lookbook' },
    { label: 'Services', href: '/#services' },
    { label: 'AI Stylist', href: '/stylist', highlight: true },
    { label: 'Admin', href: '/admin' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-dusty bg-blush/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10">
          {/* Circular RP Monogram + Wordmark */}
          <Link href="/" className="group flex items-center gap-3 leading-none">
            <div className="h-9 w-9 overflow-hidden rounded-full border border-rose bg-blush p-0.5 transition-transform duration-300 group-hover:scale-105 md:h-10 md:w-10">
              <img
                src="/images/regina-logo.png"
                alt="RP Monogram"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-medium tracking-tight text-wine transition-colors group-hover:text-burgundy md:text-2xl">
                Regina Pinto
              </span>
              <span className="mt-0.5 text-[9px] uppercase tracking-[0.26em] text-rose">
                Image Consultancy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => {
              const isActive =
                item.href === pathname ||
                (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-1.5 text-xs tracking-[0.06em] transition-colors ${
                    isActive
                      ? 'font-medium text-wine'
                      : 'text-wine/75 hover:text-burgundy'
                  }`}
                >
                  {item.highlight && (
                    <Sparkles className="h-3 w-3 text-burgundy" />
                  )}
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-burgundy"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Burgundy Pill CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <MagneticButton>
                {onOpenBooking ? (
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-blush shadow-sm transition-colors hover:bg-wine"
                  >
                    <span>Book a Consultation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <Link
                    href="/#services"
                    className="inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-blush shadow-sm transition-colors hover:bg-wine"
                  >
                    <span>Book a Consultation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </MagneticButton>
            </div>

            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-dusty bg-blushSoft text-wine lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-wine/55 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-4/5 max-w-xs flex-col justify-between border-l border-dusty bg-blush p-7"
            >
              <div>
                <div className="flex items-center justify-between border-b border-dusty pb-5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/images/regina-logo.png"
                      alt="RP Monogram"
                      className="h-8 w-8 rounded-full border border-rose object-cover"
                    />
                    <span className="font-serif text-lg tracking-wide text-wine">
                      Regina Pinto
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setMobileOpen(false)}
                    className="p-1 text-wine/70 hover:text-wine"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-8 flex flex-col gap-5">
                  {navLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between border-b border-dusty/80 pb-3 font-serif text-2xl text-wine"
                    >
                      <span>{item.label}</span>
                      {item.highlight && (
                        <Sparkles className="h-4 w-4 text-burgundy" />
                      )}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-dusty pt-6">
                {onOpenBooking ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenBooking();
                    }}
                    className="w-full rounded-full bg-burgundy py-3.5 text-center text-xs font-medium uppercase tracking-[0.16em] text-blush hover:bg-wine"
                  >
                    Book a Consultation
                  </button>
                ) : (
                  <Link
                    href="/#services"
                    onClick={() => setMobileOpen(false)}
                    className="block w-full rounded-full bg-burgundy py-3.5 text-center text-xs font-medium uppercase tracking-[0.16em] text-blush hover:bg-wine"
                  >
                    Book a Consultation
                  </Link>
                )}
                <p className="text-center text-[10px] uppercase tracking-[0.2em] text-rose">
                  Corporate · Personal · Virtual
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
