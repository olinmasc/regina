'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Menu, X } from 'lucide-react';
import { MagneticButton, OriginAwareMenu } from '@/components/motion';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Workshops', href: '/workshops' },
  { label: 'AI Stylist', href: '/stylist' },
  { label: 'Contact', href: '/contact' },
];

const QUICK_MENU_ITEMS = [
  {
    label: 'Try AI Stylist',
    description: 'Upload clothes and get wearable outfits',
    href: '/stylist',
  },
  {
    label: '1-on-1 Personal Styling',
    description: 'Fits and colours for your body shape',
    href: '/services',
  },
  {
    label: 'Past Workshops',
    description: 'Real group talks and team sessions',
    href: '/workshops',
  },
  {
    label: 'Admin Portal',
    description: 'Manage affiliate links, clicks & messages',
    href: '/admin',
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex flex-shrink-0 items-center gap-2.5">
          <img
            src="/images/regina-logo.png"
            alt="Regina Pinto logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-full border border-line object-cover"
          />
          <span className="font-serif text-xl font-medium tracking-wide text-ink">
            Regina Pinto
          </span>
        </Link>

        {/* Desktop menu with gliding active pill */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-line/80 bg-surface/80 p-1 md:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  isActive
                    ? 'font-medium text-white'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent shadow-sm"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop right quick menu (Origin-Aware Menu) + Admin + Magnetic CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          <OriginAwareMenu
            triggerLabel="Explore"
            items={QUICK_MENU_ITEMS}
            origin="top-right"
          />
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Admin</span>
          </Link>
          <MagneticButton strength={0.26} innerStrength={0.12}>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accentDark"
            >
              Book
            </Link>
          </MagneticButton>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Origin-aware Mobile menu panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, scale: 0.92, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -6 }}
            transition={{ type: 'spring', stiffness: 430, damping: 30 }}
            style={{ transformOrigin: 'top right' }}
            className="border-t border-line bg-surface px-4 py-3 shadow-lg md:hidden"
          >
            <ul className="flex flex-col divide-y divide-line">
              {NAV_LINKS.map((item, idx) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-3 text-base ${
                        isActive ? 'font-semibold text-accent' : 'text-ink'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
              <motion.li
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.03 }}
              >
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-3 text-base font-medium text-accent"
                >
                  <Lock className="h-4 w-4" />
                  <span>Admin Portal</span>
                </Link>
              </motion.li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
