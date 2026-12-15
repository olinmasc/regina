import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { SEED_AFFILIATE_PRODUCTS, SEED_LOOKBOOK_ITEMS } from './seed-data';
import {
  AestheticVibe,
  AffiliateProduct,
  AnalyticsSummary,
  BodyType,
  ConsultationBooking,
  LookbookItem,
  ProductCategory,
} from '@/types';

interface StylistSessionRecord {
  id: string;
  bodyType: BodyType;
  aesthetic: AestheticVibe;
  occasion: string;
  garmentCategories: string[];
  garmentCount: number;
  aiMode: 'gemini' | 'atelier_curated';
  createdAt: string;
}

interface ClickEventRecord {
  id: string;
  productId: string;
  source: string;
  lookTitle: string;
  createdAt: string;
}

interface ReginaStoreData {
  products: AffiliateProduct[];
  lookbook: LookbookItem[];
  sessions: StylistSessionRecord[];
  clickEvents: ClickEventRecord[];
  consultations: ConsultationBooking[];
}

declare global {
  // eslint-disable-next-line no-var
  var __reginaStore: ReginaStoreData | undefined;
}

function getStorePath(): string {
  if (process.env.VERCEL === '1') {
    return path.join('/tmp', 'regina-store.json');
  }
  return path.join(process.cwd(), 'data', 'regina-store.json');
}

function createInitialSeedStore(): ReginaStoreData {
  const now = new Date().toISOString();
  const baseMs = Date.now();

  const products: AffiliateProduct[] = SEED_AFFILIATE_PRODUCTS.map((p) => ({
    ...p,
    createdAt: now,
    updatedAt: now,
  }));

  const lookbook: LookbookItem[] = SEED_LOOKBOOK_ITEMS.map((item) => ({
    ...item,
  }));

  const sampleConfigs: Array<{
    id: string;
    bodyType: BodyType;
    aesthetic: AestheticVibe;
    occasion: string;
    cats: string[];
    count: number;
  }> = [
    {
      id: 'seed-sess-1',
      bodyType: 'hourglass',
      aesthetic: 'Executive Power Dressing',
      occasion: 'Boardroom / Executive',
      cats: ['Outerwear', 'Top', 'Bottom', 'Footwear'],
      count: 4,
    },
    {
      id: 'seed-sess-2',
      bodyType: 'pear',
      aesthetic: 'Contemporary Chic',
      occasion: 'Gallery & Cocktail',
      cats: ['Top', 'Bottom', 'Outerwear', 'Footwear'],
      count: 4,
    },
    {
      id: 'seed-sess-3',
      bodyType: 'rectangle',
      aesthetic: 'Old Money Minimalist',
      occasion: 'Boardroom / Executive',
      cats: ['Outerwear', 'Bottom', 'Top', 'Bag'],
      count: 4,
    },
    {
      id: 'seed-sess-4',
      bodyType: 'inverted_triangle',
      aesthetic: 'Evening & Occasion',
      occasion: 'Intimate Dinner',
      cats: ['Dress', 'Footwear', 'Jewelry'],
      count: 3,
    },
    {
      id: 'seed-sess-5',
      bodyType: 'apple',
      aesthetic: 'Indo-Western Fusion',
      occasion: 'Wedding & Festive',
      cats: ['Top', 'Bottom', 'Outerwear', 'Jewelry'],
      count: 4,
    },
    {
      id: 'seed-sess-6',
      bodyType: 'hourglass',
      aesthetic: 'Contemporary Chic',
      occasion: 'Weekend Luxury',
      cats: ['Outerwear', 'Top', 'Bottom', 'Footwear', 'Bag'],
      count: 5,
    },
  ];

  const sessions: StylistSessionRecord[] = sampleConfigs.map((cfg, idx) => ({
    id: cfg.id,
    bodyType: cfg.bodyType,
    aesthetic: cfg.aesthetic,
    occasion: cfg.occasion,
    garmentCategories: cfg.cats,
    garmentCount: cfg.count,
    aiMode: 'atelier_curated',
    createdAt: new Date(baseMs - (idx + 1) * 3600 * 1000 * 6).toISOString(),
  }));

  const consultations: ConsultationBooking[] = [
    {
      id: 'seed-cons-1',
      name: 'Ananya Kapoor',
      email: 'ananya.kapoor@example.com',
      phone: '+91 98201 44120',
      service: '1-on-1 Personal Styling & Silhouette Makeover',
      preferredDate: '2026-12-28',
      notes:
        'Looking to curate a 6-event executive & occasion capsule wardrobe.',
      createdAt: new Date(baseMs - 86400 * 1000 * 2).toISOString(),
    },
  ];

  return {
    products,
    lookbook,
    sessions,
    clickEvents: [],
    consultations,
  };
}

function saveStore(store: ReginaStoreData): void {
  try {
    const filePath = getStorePath();
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    // Gracefully keep operating in-memory on read-only serverless filesystems
    console.warn('[db] Unable to persist store to disk:', err);
  }
}

function getStore(): ReginaStoreData {
  if (global.__reginaStore) {
    return global.__reginaStore;
  }

  const filePath = getStorePath();
  if (fs.existsSync(filePath)) {
    try {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<ReginaStoreData>;
      if (
        Array.isArray(parsed.products) &&
        parsed.products.length > 0 &&
        Array.isArray(parsed.lookbook)
      ) {
        global.__reginaStore = {
          products: parsed.products,
          lookbook: parsed.lookbook,
          sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
          clickEvents: Array.isArray(parsed.clickEvents)
            ? parsed.clickEvents
            : [],
          consultations: Array.isArray(parsed.consultations)
            ? parsed.consultations
            : [],
        };
        return global.__reginaStore;
      }
    } catch {
      // fall through to seed store
    }
  }

  const seeded = createInitialSeedStore();
  global.__reginaStore = seeded;
  saveStore(seeded);
  return seeded;
}

export function getAllProducts(): AffiliateProduct[] {
  const store = getStore();
  return [...store.products].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export function getActiveProducts(): AffiliateProduct[] {
  const store = getStore();
  return store.products
    .filter((p) => p.active)
    .sort((a, b) => b.clicks - a.clicks);
}

export function getProductById(id: string): AffiliateProduct | null {
  const store = getStore();
  return store.products.find((p) => p.id === id) ?? null;
}

export interface ProductInput {
  title: string;
  brand: string;
  category: ProductCategory;
  bodyTypes: BodyType[];
  aestheticTags: AestheticVibe[];
  priceDisplay: string;
  imageUrl: string;
  affiliateUrl: string;
  stylingNote: string;
  active?: boolean;
}

export function createProduct(input: ProductInput): AffiliateProduct {
  const store = getStore();
  const id = `prod-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  const created: AffiliateProduct = {
    id,
    title: input.title.trim(),
    brand: input.brand.trim(),
    category: input.category,
    bodyTypes: input.bodyTypes,
    aestheticTags: input.aestheticTags,
    priceDisplay: input.priceDisplay.trim(),
    imageUrl: input.imageUrl.trim(),
    affiliateUrl: input.affiliateUrl.trim(),
    stylingNote: input.stylingNote.trim(),
    active: input.active !== false,
    clicks: 0,
    impressions: 0,
    createdAt: now,
    updatedAt: now,
  };
  store.products.unshift(created);
  saveStore(store);
  return created;
}

export function updateProduct(
  id: string,
  input: Partial<ProductInput>
): AffiliateProduct | null {
  const store = getStore();
  const idx = store.products.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const existing = store.products[idx];
  const updated: AffiliateProduct = {
    ...existing,
    title: (input.title ?? existing.title).trim(),
    brand: (input.brand ?? existing.brand).trim(),
    category: input.category ?? existing.category,
    bodyTypes: input.bodyTypes ?? existing.bodyTypes,
    aestheticTags: input.aestheticTags ?? existing.aestheticTags,
    priceDisplay: (input.priceDisplay ?? existing.priceDisplay).trim(),
    imageUrl: (input.imageUrl ?? existing.imageUrl).trim(),
    affiliateUrl: (input.affiliateUrl ?? existing.affiliateUrl).trim(),
    stylingNote: (input.stylingNote ?? existing.stylingNote).trim(),
    active: input.active ?? existing.active,
    updatedAt: new Date().toISOString(),
  };

  store.products[idx] = updated;
  saveStore(store);
  return updated;
}

export function deleteProduct(id: string): boolean {
  const store = getStore();
  const before = store.products.length;
  store.products = store.products.filter((p) => p.id !== id);
  if (store.products.length < before) {
    saveStore(store);
    return true;
  }
  return false;
}

export function incrementProductImpressions(productIds: string[]): void {
  const uniqueIds = new Set(productIds.filter(Boolean));
  if (uniqueIds.size === 0) return;

  const store = getStore();
  let changed = false;
  for (const prod of store.products) {
    if (uniqueIds.has(prod.id)) {
      prod.impressions += 1;
      changed = true;
    }
  }
  if (changed) saveStore(store);
}

export function recordProductClick(
  productId: string,
  source = 'direct',
  lookTitle = ''
): AffiliateProduct | null {
  const store = getStore();
  const prod = store.products.find((p) => p.id === productId);
  if (!prod) return null;

  prod.clicks += 1;
  store.clickEvents.push({
    id: `clk-${crypto.randomUUID().slice(0, 10)}`,
    productId,
    source,
    lookTitle,
    createdAt: new Date().toISOString(),
  });
  saveStore(store);
  return prod;
}

export function getLookbookWithProducts(): LookbookItem[] {
  const store = getStore();
  const productMap = new Map<string, AffiliateProduct>();
  for (const prod of store.products) {
    productMap.set(prod.id, prod);
  }

  return store.lookbook.map((item) => ({
    ...item,
    products: item.productIds
      .map((pid) => productMap.get(pid))
      .filter((p): p is AffiliateProduct => Boolean(p && p.active)),
  }));
}

export function recordStylistSession(params: {
  bodyType: BodyType;
  aesthetic: AestheticVibe;
  occasion: string;
  garmentCategories: string[];
  garmentCount: number;
  aiMode: 'gemini' | 'atelier_curated';
}): string {
  const store = getStore();
  const id = `sess-${crypto.randomUUID().slice(0, 10)}`;
  store.sessions.unshift({
    id,
    bodyType: params.bodyType,
    aesthetic: params.aesthetic,
    occasion: params.occasion,
    garmentCategories: params.garmentCategories,
    garmentCount: params.garmentCount,
    aiMode: params.aiMode,
    createdAt: new Date().toISOString(),
  });
  saveStore(store);
  return id;
}

export function createConsultation(input: {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  notes: string;
}): ConsultationBooking {
  const store = getStore();
  const booking: ConsultationBooking = {
    id: `cons-${crypto.randomUUID().slice(0, 8)}`,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    service: input.service.trim(),
    preferredDate: input.preferredDate.trim(),
    notes: input.notes.trim(),
    createdAt: new Date().toISOString(),
  };
  store.consultations.unshift(booking);
  saveStore(store);
  return booking;
}

export function getAnalyticsSummary(): AnalyticsSummary {
  const store = getStore();
  const categoryCounts = new Map<string, number>();

  for (const sess of store.sessions) {
    for (const cat of sess.garmentCategories) {
      categoryCounts.set(cat, (categoryCounts.get(cat) ?? 0) + 1);
    }
  }

  const garmentDistribution = Array.from(categoryCounts.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);

  const products = store.products;
  const totalClicks = products.reduce((sum, p) => sum + p.clicks, 0);
  const totalImpressions = products.reduce((sum, p) => sum + p.impressions, 0);
  const overallCtr =
    totalImpressions > 0
      ? Number(((totalClicks / totalImpressions) * 100).toFixed(1))
      : 0;

  const productPerformance = products
    .map((p) => ({
      id: p.id,
      title: p.title,
      brand: p.brand,
      category: p.category,
      priceDisplay: p.priceDisplay,
      clicks: p.clicks,
      impressions: p.impressions,
      ctr:
        p.impressions > 0
          ? Number(((p.clicks / p.impressions) * 100).toFixed(1))
          : 0,
      active: p.active,
    }))
    .sort((a, b) => b.clicks - a.clicks || b.ctr - a.ctr);

  return {
    totalSessions: store.sessions.length,
    totalClicks,
    totalImpressions,
    overallCtr,
    activeProductsCount: products.filter((p) => p.active).length,
    garmentDistribution,
    productPerformance,
    recentConsultations: store.consultations.slice(0, 20),
  };
}
