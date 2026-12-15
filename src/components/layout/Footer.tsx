import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-burgundy/40 bg-wine text-blush">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/regina-logo.png"
                alt="Regina Pinto Monogram"
                className="h-12 w-12 rounded-full border border-rose object-cover"
              />
              <div>
                <p className="font-serif text-2xl font-light tracking-[0.14em] text-blush md:text-3xl">
                  Regina Pinto
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-rose">
                  Image Consultant · Executive Presence Coach
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-dusty/85">
              Personalised image consulting, silhouette architecture, and
              wardrobe curation to help you look polished, feel confident, and
              command every room.
            </p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-rose">
              By Appointment Only · atelier@reginapinto.com
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-rose">
                Practice
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-dusty/90">
                <li>
                  <Link href="/#sessions" className="hover:text-blush">
                    Live Workshops &amp; Keynotes
                  </Link>
                </li>
                <li>
                  <Link href="/#lookbook" className="hover:text-blush">
                    Curated Style Archive
                  </Link>
                </li>
                <li>
                  <Link href="/#services" className="hover:text-blush">
                    Bespoke Services
                  </Link>
                </li>
                <li>
                  <Link href="/stylist" className="hover:text-blush">
                    AI Personal Stylist
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-rose">
                Atelier
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-dusty/90">
                <li>
                  <Link href="/admin" className="hover:text-blush">
                    Admin Affiliate Portal
                  </Link>
                </li>
                <li>
                  <span>Mumbai · Corporate &amp; Studio</span>
                </li>
                <li>
                  <span>Worldwide via Zoom / Meet</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-rose">
                Specialties
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs uppercase tracking-[0.16em] text-dusty/90">
                <li>Executive Presence</li>
                <li>Silhouette Architecture</li>
                <li>Colour &amp; Proportion</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-burgundy/40 pt-8 text-xs text-dusty/75 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Regina Pinto Image Consultancy &amp; Styling. All rights reserved.</p>
          <p className="text-[10px] uppercase tracking-[0.22em] text-rose">
            Style That Commands the Room
          </p>
        </div>
      </div>
    </footer>
  );
}
