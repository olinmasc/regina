'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ExternalLink, Lock, Sparkles } from 'lucide-react';
import { AffiliateProduct, ProductCategory } from '@/types';
import { REAL_WORKSHOPS } from '@/lib/real-media';
import { REAL_SERVICES } from '@/lib/services-data';
import { useSavedItems } from '@/lib/use-saved-items';
import {
  ButtonToProgress,
  FadeUp,
  HoldToConfirm,
  LiquidHeart,
  MagneticButton,
  OriginAwareMenu,
  ParallaxFrame,
  ProgressiveImage,
  SearchExpand,
  SkeletonHandoff,
  TabPillGlide,
  ToggleSquash,
  VelocityTilt,
} from '@/components/motion';
import type { ProgressButtonStatus } from '@/components/motion';
import { ReadMore } from '@/components/ui/ReadMore';

type ExploreTab = 'all' | 'workshops' | 'services' | 'saved';
type ShopCategoryFilter = 'All' | ProductCategory;

const SHOP_CATEGORIES: ShopCategoryFilter[] = [
  'All',
  'Outerwear',
  'Top',
  'Bottom',
  'Dress',
  'Footwear',
  'Jewelry',
];

interface HomeClientProps {
  affiliateProducts: AffiliateProduct[];
}

interface ExploreCardItem {
  id: string;
  kind: 'workshop' | 'service';
  title: string;
  summary: string;
  details: string[];
  imageSrc?: string;
  imageAlt?: string;
  categoryLabel: string;
  href: string;
  ctaLabel: string;
  searchText: string;
}

export function HomeClient({ affiliateProducts }: HomeClientProps) {
  const router = useRouter();
  const { savedIds, toggleSaved, isSaved } = useSavedItems();

  const [activeTab, setActiveTab] = useState<ExploreTab>('all');
  const [shopCategory, setShopCategory] = useState<ShopCategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDetails, setShowDetails] = useState(false);
  const [isHandingOff, setIsHandingOff] = useState(false);
  const [launchStatus, setLaunchStatus] =
    useState<ProgressButtonStatus>('idle');
  const [launchProgress, setLaunchProgress] = useState<number>(0);

  const handoffTimerRef = useRef<number | null>(null);
  const launchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (handoffTimerRef.current !== null) {
        window.clearTimeout(handoffTimerRef.current);
      }
      if (launchTimerRef.current !== null) {
        window.clearInterval(launchTimerRef.current);
      }
    };
  }, []);

  const allItems = useMemo<ExploreCardItem[]>(() => {
    const workshopCards: ExploreCardItem[] = REAL_WORKSHOPS.map((ws) => ({
      id: `ws-${ws.id}`,
      kind: 'workshop',
      title: ws.title,
      summary: ws.summary,
      details: [ws.details],
      imageSrc: ws.src,
      imageAlt: ws.alt,
      categoryLabel: ws.category || 'Workshop',
      href: '/workshops',
      ctaLabel: 'See workshop',
      searchText: `${ws.title} ${ws.summary} ${ws.details} ${ws.category || ''} ${(ws.tags || []).join(' ')}`.toLowerCase(),
    }));

    const serviceCards: ExploreCardItem[] = REAL_SERVICES.map((svc) => ({
      id: `svc-${svc.id}`,
      kind: 'service',
      title: svc.title,
      summary: svc.summary,
      details: svc.details,
      categoryLabel: 'Service',
      href: `/contact?service=${encodeURIComponent(svc.title)}`,
      ctaLabel: 'Book this service',
      searchText: `${svc.title} ${svc.summary} ${svc.details.join(' ')} ${svc.tags.join(' ')}`.toLowerCase(),
    }));

    return [...workshopCards, ...serviceCards];
  }, []);

  const savedExploreCount = useMemo(
    () => allItems.filter((item) => savedIds.includes(item.id)).length,
    [allItems, savedIds]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      if (activeTab === 'workshops' && item.kind !== 'workshop') return false;
      if (activeTab === 'services' && item.kind !== 'service') return false;
      if (activeTab === 'saved' && !savedIds.includes(item.id)) return false;
      if (q && !item.searchText.includes(q)) return false;
      return true;
    });
  }, [allItems, activeTab, savedIds, searchQuery]);

  const availableShopCategories = useMemo<ShopCategoryFilter[]>(() => {
    const present = new Set(affiliateProducts.map((p) => p.category));
    return ['All', ...SHOP_CATEGORIES.filter((c) => c !== 'All' && present.has(c))];
  }, [affiliateProducts]);

  const filteredShopProducts = useMemo(() => {
    if (shopCategory === 'All') return affiliateProducts;
    return affiliateProducts.filter((p) => p.category === shopCategory);
  }, [affiliateProducts, shopCategory]);

  const handleTabChange = (next: ExploreTab) => {
    if (next === activeTab) return;
    if (handoffTimerRef.current !== null) {
      window.clearTimeout(handoffTimerRef.current);
    }
    setIsHandingOff(true);
    setActiveTab(next);
    handoffTimerRef.current = window.setTimeout(() => {
      setIsHandingOff(false);
    }, 220);
  };

  const handleLaunchStylist = () => {
    if (launchStatus === 'loading' || launchStatus === 'success') return;
    setLaunchStatus('loading');
    setLaunchProgress(12);

    let p = 12;
    launchTimerRef.current = window.setInterval(() => {
      p = Math.min(100, p + 22);
      setLaunchProgress(p);
      if (p >= 100) {
        if (launchTimerRef.current !== null) {
          window.clearInterval(launchTimerRef.current);
          launchTimerRef.current = null;
        }
        setLaunchStatus('success');
        window.setTimeout(() => {
          router.push('/stylist');
        }, 380);
      }
    }, 130);
  };

  const handleConfirmBooking = () => {
    const firstSavedService = REAL_SERVICES.find((s) =>
      savedIds.includes(`svc-${s.id}`)
    );
    const target = firstSavedService
      ? `/contact?service=${encodeURIComponent(firstSavedService.title)}`
      : '/contact';
    window.setTimeout(() => {
      router.push(target);
    }, 450);
  };

  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative border-b border-line/80 bg-gradient-to-b from-blush/55 via-cream to-cream">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-rose/20 blur-3xl sm:h-96 sm:w-96"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:min-h-[calc(100vh-7rem)] md:grid-cols-12 md:gap-12 md:py-16">
          {/* Left Copy */}
          <div className="order-2 md:order-1 md:col-span-7">
            <FadeUp immediate delay={0.05} y={14}>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.18em] text-accent">
                <span>Regina Pinto</span>
                <span className="h-1 w-1 rounded-full bg-rose" />
                <span>Image &amp; Styling</span>
              </p>
            </FadeUp>

            <FadeUp immediate delay={0.12} y={20}>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.08] text-ink sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                Dress with{' '}
                <span className="italic text-accent">confidence</span>, every
                day
              </h1>
            </FadeUp>

            <FadeUp immediate delay={0.2} y={16}>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
                Personal styling, wardrobe help, and image workshops by Regina
                Pinto. Clear advice for real clothes and real days.
              </p>
            </FadeUp>

            <FadeUp immediate delay={0.28} y={14}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton strength={0.28} innerStrength={0.14}>
                  <Link
                    href="/stylist"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-medium text-white shadow-sm transition-colors hover:bg-accentDark"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Try AI Stylist</span>
                  </Link>
                </MagneticButton>

                <MagneticButton strength={0.24} innerStrength={0.12}>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/25 bg-surface px-7 py-3.5 text-base font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Book a Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>

                <OriginAwareMenu
                  triggerLabel="Jump to"
                  origin="top-left"
                  items={[
                    {
                      label: 'Personal Services',
                      description: '1-on-1 styling and wardrobe reviews',
                      href: '/services',
                    },
                    {
                      label: 'Past Workshops',
                      description: 'Real talks and group sessions',
                      href: '/workshops',
                    },
                  ]}
                />
              </div>
            </FadeUp>
          </div>

          {/* Right Real Portrait with Parallax + Velocity Tilt + Skeleton Handoff */}
          <div className="order-1 md:order-2 md:col-span-5">
            <FadeUp immediate delay={0.16} y={24}>
              <ParallaxFrame offset={18} className="mx-auto max-w-sm">
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2.5 rounded-t-[11rem] rounded-b-[1.5rem] bg-accent/15"
                  />
                  <VelocityTilt maxTilt={7}>
                    <div className="relative overflow-hidden rounded-t-[10rem] rounded-b-2xl border border-line bg-surface shadow-xl shadow-ink/10">
                      <ProgressiveImage
                        src="/images/regina-hero.jpg"
                        alt="Regina Pinto"
                        width={800}
                        height={1000}
                        loading="eager"
                        wrapperClassName="aspect-[4/5] w-full"
                        className="object-cover object-top"
                      />
                    </div>
                  </VelocityTilt>
                </div>
              </ParallaxFrame>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* EXPLORE WORKSHOPS & SERVICES SECTION */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <FadeUp>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-serif text-3xl font-medium text-ink sm:text-4xl">
                Services &amp; past workshops
              </h2>
              <p className="mt-2 max-w-xl text-base text-muted">
                Browse real sessions, filter by topic, or tap the heart to save
                what you want to ask about.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ToggleSquash
                checked={showDetails}
                onChange={setShowDetails}
                label="Show details"
                ariaLabel="Show extra details on every card"
              />
            </div>
          </div>
        </FadeUp>

        {/* Controls Bar: Tab Pill Glide + Search Expand */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <TabPillGlide<ExploreTab>
            layoutId="home-explore-tabs"
            ariaLabel="Filter services and workshops"
            value={activeTab}
            onChange={handleTabChange}
            options={[
              { id: 'all', label: 'All', count: allItems.length },
              {
                id: 'workshops',
                label: 'Workshops',
                count: REAL_WORKSHOPS.length,
              },
              {
                id: 'services',
                label: 'Services',
                count: REAL_SERVICES.length,
              },
              { id: 'saved', label: 'Saved', count: savedExploreCount },
            ]}
          />

          <SearchExpand
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search workshops or services..."
          />
        </div>

        {/* Grid with Skeleton Handoff */}
        <SkeletonHandoff
          loading={isHandingOff}
          className="mt-7"
          skeleton={
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-2xl border border-line bg-surface p-4"
                >
                  <div className="editorial-shimmer aspect-[4/3] w-full rounded-xl" />
                  <div className="editorial-shimmer mt-4 h-5 w-2/3 rounded" />
                  <div className="editorial-shimmer mt-2 h-4 w-full rounded" />
                  <div className="editorial-shimmer mt-1.5 h-4 w-4/5 rounded" />
                </div>
              ))}
            </div>
          }
        >
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-10 text-center">
              <p className="font-serif text-2xl text-ink">
                {activeTab === 'saved'
                  ? 'Nothing saved yet'
                  : 'No matches found'}
              </p>
              <p className="mt-2 text-sm text-muted">
                {activeTab === 'saved'
                  ? 'Tap the heart on any workshop or service to keep it here.'
                  : 'Try clearing your search or switching tabs.'}
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const liked = isSaved(item.id);
                return (
                  <VelocityTilt key={item.id} maxTilt={6} className="h-full">
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/60">
                      {item.imageSrc ? (
                        <div className="relative">
                          <ProgressiveImage
                            src={item.imageSrc}
                            alt={item.imageAlt || item.title}
                            loading="lazy"
                            wrapperClassName="aspect-[4/3] w-full"
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div className="absolute right-3 top-3 z-10">
                            <LiquidHeart
                              liked={liked}
                              onToggle={() => toggleSaved(item.id)}
                              ariaLabel={
                                liked
                                  ? `Remove ${item.title} from saved`
                                  : `Save ${item.title}`
                              }
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between border-b border-line bg-blush/45 px-5 py-3.5">
                          <span className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
                            {item.categoryLabel}
                          </span>
                          <LiquidHeart
                            liked={liked}
                            size="sm"
                            onToggle={() => toggleSaved(item.id)}
                            ariaLabel={
                              liked
                                ? `Remove ${item.title} from saved`
                                : `Save ${item.title}`
                            }
                          />
                        </div>
                      )}

                      <div className="flex flex-1 flex-col p-5">
                        {item.imageSrc && (
                          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                            {item.categoryLabel}
                          </span>
                        )}
                        <h3 className="mt-1 font-serif text-2xl font-medium text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {item.summary}
                        </p>

                        <ReadMore forceOpen={showDetails ? true : undefined}>
                          <ul className="space-y-1.5">
                            {item.details.map((d) => (
                              <li key={d}>• {d}</li>
                            ))}
                          </ul>
                        </ReadMore>

                        <div className="mt-auto pt-4">
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accentDark"
                          >
                            <span>{item.ctaLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </VelocityTilt>
                );
              })}
            </div>
          )}
        </SkeletonHandoff>
      </section>

      {/* COMPLETE THE LOOK (SHOWN ONLY WHEN ADMIN HAS POSTED REAL AFFILIATE LINKS) */}
      {affiliateProducts.length > 0 && (
        <section
          id="complete-the-look"
          className="border-t border-line bg-surface/60"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
            <FadeUp>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <h2 className="font-serif text-3xl font-medium text-ink sm:text-4xl">
                    Complete the Look
                  </h2>
                  <p className="mt-2 max-w-xl text-base text-muted">
                    Affiliate pieces added by Regina Pinto.
                  </p>
                </div>

                <Link
                  href="/admin"
                  className="inline-flex self-start items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent md:self-auto"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Manage in Admin</span>
                </Link>
              </div>
            </FadeUp>

            {availableShopCategories.length > 2 && (
              <div className="mt-7 overflow-x-auto pb-1">
                <TabPillGlide<ShopCategoryFilter>
                  layoutId="home-shop-categories"
                  ariaLabel="Filter affiliate links by category"
                  value={shopCategory}
                  onChange={setShopCategory}
                  size="sm"
                  options={availableShopCategories.map((cat) => ({
                    id: cat,
                    label: cat,
                    count:
                      cat === 'All'
                        ? affiliateProducts.length
                        : affiliateProducts.filter((p) => p.category === cat)
                            .length,
                  }))}
                />
              </div>
            )}

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredShopProducts.map((product) => {
                const saveKey = `prod-${product.id}`;
                const liked = isSaved(saveKey);
                return (
                  <VelocityTilt key={product.id} maxTilt={6} className="h-full">
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/60">
                      <div className="relative">
                        <ProgressiveImage
                          src={product.imageUrl}
                          alt={product.title}
                          loading="lazy"
                          wrapperClassName="aspect-[4/3] w-full bg-cream"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute right-3 top-3 z-10">
                          <LiquidHeart
                            liked={liked}
                            onToggle={() => toggleSaved(saveKey)}
                            ariaLabel={
                              liked
                                ? `Remove ${product.title} from saved`
                                : `Save ${product.title}`
                            }
                          />
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.14em]">
                          <span className="text-accent">{product.brand}</span>
                          <span className="text-muted">{product.category}</span>
                        </div>
                        <h3 className="mt-1 font-serif text-xl font-medium text-ink">
                          {product.title}
                        </h3>
                        <p className="mt-1 text-base font-medium text-accent">
                          {product.priceDisplay}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {product.stylingNote}
                        </p>

                        <div className="mt-auto pt-4">
                          <MagneticButton strength={0.22} innerStrength={0.1}>
                            <a
                              href={`/api/track-click/${product.id}?source=homepage`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accentDark"
                            >
                              <span>Shop Now</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </MagneticButton>
                        </div>
                      </div>
                    </article>
                  </VelocityTilt>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* INTERACTIVE ACTION BAND: Button to Progress + Hold to Confirm */}
      <section className="border-t border-line bg-blush/35">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-16">
          <FadeUp>
            <VelocityTilt maxTilt={5} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-7 sm:p-8">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                    3 Simple Steps
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium text-ink">
                    Build outfits from your own closet
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-muted">
                    Pick your body shape, choose the occasion, and upload photos
                    of clothes you already own. Get honest, wearable pairings.
                  </p>
                </div>

                <div className="mt-7">
                  <ButtonToProgress
                    status={launchStatus}
                    progress={launchProgress}
                    idleLabel="Launch AI Stylist"
                    loadingLabel="Opening studio"
                    successLabel="Ready"
                    onClick={handleLaunchStylist}
                  />
                </div>
              </div>
            </VelocityTilt>
          </FadeUp>

          <FadeUp delay={0.08}>
            <VelocityTilt maxTilt={5} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-7 sm:p-8">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                    Personal Help
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium text-ink">
                    Ready to talk with Regina?
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-muted">
                    Press and hold the button below to open the booking form
                    {savedIds.some((id) => id.startsWith('svc-'))
                      ? ' with your saved service pre-selected.'
                      : ' for a consultation or workshop inquiry.'}
                  </p>
                </div>

                <div className="mt-7">
                  <HoldToConfirm
                    label="Hold to Book a Consultation"
                    holdingLabel="Keep holding..."
                    confirmedLabel="Opening form"
                    onConfirm={handleConfirmBooking}
                    durationMs={850}
                  />
                </div>
              </div>
            </VelocityTilt>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
