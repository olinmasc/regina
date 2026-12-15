import Database from 'better-sqlite3';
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
  LookbookCategory,
  LookbookItem,
  ProductCategory,
} from '@/types';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'regina.db');

declare global {
  // eslint-disable-next-line no-var
  var __reginaDb: Database.Database | undefined;
  // eslint-disable-next-line no-var
  var __reginaDbInitialized: boolean | undefined;
}

function getDbInstance(): Database.Database {
  if (!global.__reginaDb) {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    global.__reginaDb = db;
  }

  if (!global.__reginaDbInitialized) {
    initializeSchemaAndSeed(global.__reginaDb);
    global.__reginaDbInitialized = true;
  }

  return global.__reginaDb;
}

function initializeSchemaAndSeed(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS affiliate_products (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      brand TEXT NOT NULL,
      category TEXT NOT NULL,
      body_types_json TEXT NOT NULL,
      aesthetic_tags_json TEXT NOT NULL,
      price_display TEXT NOT NULL,
      image_url TEXT NOT NULL,
      affiliate_url TEXT NOT NULL,
      styling_note TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1,
      clicks INTEGER NOT NULL DEFAULT 0,
      impressions INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS lookbook_items (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      season TEXT NOT NULL,
      image_url TEXT NOT NULL,
      aspect_ratio TEXT NOT NULL,
      summary TEXT NOT NULL,
      styling_breakdown TEXT NOT NULL,
      client_note TEXT NOT NULL,
      product_ids_json TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS stylist_sessions (
      id TEXT PRIMARY KEY,
      body_type TEXT NOT NULL,
      aesthetic TEXT NOT NULL,
      occasion TEXT NOT NULL,
      garment_categories_json TEXT NOT NULL,
      garment_count INTEGER NOT NULL,
      ai_mode TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS click_events (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      source TEXT NOT NULL,
      look_title TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS consultations (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      service TEXT NOT NULL,
      preferred_date TEXT NOT NULL,
      notes TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  const productCountRow = db
    .prepare('SELECT COUNT(*) as count FROM affiliate_products')
    .get() as { count: number };

  if (productCountRow.count === 0) {
    const now = new Date().toISOString();
    const insertProduct = db.prepare(`
      INSERT INTO affiliate_products (
        id, title, brand, category, body_types_json, aesthetic_tags_json,
        price_display, image_url, affiliate_url, styling_note, active,
        clicks, impressions, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const seedProductsTx = db.transaction(() => {
      for (const p of SEED_AFFILIATE_PRODUCTS) {
        insertProduct.run(
          p.id,
          p.title,
          p.brand,
          p.category,
          JSON.stringify(p.bodyTypes),
          JSON.stringify(p.aestheticTags),
          p.priceDisplay,
          p.imageUrl,
          p.affiliateUrl,
          p.stylingNote,
          p.active ? 1 : 0,
          p.clicks,
          p.impressions,
          now,
          now
        );
      }
    });
    seedProductsTx();
  }

  const lookbookCountRow = db
    .prepare('SELECT COUNT(*) as count FROM lookbook_items')
    .get() as { count: number };

  if (lookbookCountRow.count === 0) {
    const insertLook = db.prepare(`
      INSERT INTO lookbook_items (
        id, title, category, season, image_url, aspect_ratio,
        summary, styling_breakdown, client_note, product_ids_json, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const seedLookbookTx = db.transaction(() => {
      SEED_LOOKBOOK_ITEMS.forEach((item, idx) => {
        insertLook.run(
          item.id,
          item.title,
          item.category,
          item.season,
          item.imageUrl,
          item.aspectRatio,
          item.summary,
          item.stylingBreakdown,
          item.clientNote,
          JSON.stringify(item.productIds),
          idx
        );
      });
    });
    seedLookbookTx();
  }

  const sessionCountRow = db
    .prepare('SELECT COUNT(*) as count FROM stylist_sessions')
    .get() as { count: number };

  if (sessionCountRow.count === 0) {
    const insertSession = db.prepare(`
      INSERT INTO stylist_sessions (
        id, body_type, aesthetic, occasion, garment_categories_json,
        garment_count, ai_mode, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const sampleSessions = [
      ['seed-sess-1', 'hourglass', 'Executive Power Dressing', 'Boardroom / Executive', ['Outerwear', 'Top', 'Bottom', 'Footwear'], 4],
      ['seed-sess-2', 'pear', 'Contemporary Chic', 'Gallery & Cocktail', ['Top', 'Bottom', 'Outerwear', 'Footwear'], 4],
      ['seed-sess-3', 'rectangle', 'Old Money Minimalist', 'Boardroom / Executive', ['Outerwear', 'Bottom', 'Top', 'Bag'], 4],
      ['seed-sess-4', 'inverted_triangle', 'Evening & Occasion', 'Intimate Dinner', ['Dress', 'Footwear', 'Jewelry'], 3],
      ['seed-sess-5', 'apple', 'Indo-Western Fusion', 'Wedding & Festive', ['Top', 'Bottom', 'Outerwear', 'Jewelry'], 4],
      ['seed-sess-6', 'hourglass', 'Contemporary Chic', 'Weekend Luxury', ['Outerwear', 'Top', 'Bottom', 'Footwear', 'Bag'], 5],
    ] as const;

    const now = Date.now();
    const seedSessionsTx = db.transaction(() => {
      sampleSessions.forEach(([id, bodyType, aesthetic, occasion, cats, count], idx) => {
        insertSession.run(
          id,
          bodyType,
          aesthetic,
          occasion,
          JSON.stringify(cats),
          count,
          'atelier_curated',
          new Date(now - (idx + 1) * 3600 * 1000 * 6).toISOString()
        );
      });
    });
    seedSessionsTx();
  }

  const consultationCountRow = db
    .prepare('SELECT COUNT(*) as count FROM consultations')
    .get() as { count: number };

  if (consultationCountRow.count === 0) {
    db.prepare(`
      INSERT INTO consultations (
        id, name, email, phone, service, preferred_date, notes, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'seed-cons-1',
      'Ananya Kapoor',
      'ananya.kapoor@example.com',
      '+91 98201 44120',
      'Bridal Trousseau Curation',
      '2026-12-28',
      'Looking to curate a 6-event contemporary destination wedding wardrobe in Udaipur.',
      new Date(Date.now() - 86400 * 1000 * 2).toISOString()
    );
  }
}

interface ProductRow {
  id: string;
  title: string;
  brand: string;
  category: string;
  body_types_json: string;
  aesthetic_tags_json: string;
  price_display: string;
  image_url: string;
  affiliate_url: string;
  styling_note: string;
  active: number;
  clicks: number;
  impressions: number;
  created_at: string;
  updated_at: string;
}

function mapProductRow(row: ProductRow): AffiliateProduct {
  return {
    id: row.id,
    title: row.title,
    brand: row.brand,
    category: row.category as ProductCategory,
    bodyTypes: JSON.parse(row.body_types_json) as BodyType[],
    aestheticTags: JSON.parse(row.aesthetic_tags_json) as AestheticVibe[],
    priceDisplay: row.price_display,
    imageUrl: row.image_url,
    affiliateUrl: row.affiliate_url,
    stylingNote: row.styling_note,
    active: row.active === 1,
    clicks: row.clicks,
    impressions: row.impressions,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function getAllProducts(): AffiliateProduct[] {
  const db = getDbInstance();
  const rows = db
    .prepare('SELECT * FROM affiliate_products ORDER BY created_at DESC')
    .all() as ProductRow[];
  return rows.map(mapProductRow);
}

export function getActiveProducts(): AffiliateProduct[] {
  const db = getDbInstance();
  const rows = db
    .prepare('SELECT * FROM affiliate_products WHERE active = 1 ORDER BY clicks DESC')
    .all() as ProductRow[];
  return rows.map(mapProductRow);
}

export function getProductById(id: string): AffiliateProduct | null {
  const db = getDbInstance();
  const row = db
    .prepare('SELECT * FROM affiliate_products WHERE id = ?')
    .get(id) as ProductRow | undefined;
  return row ? mapProductRow(row) : null;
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
  const db = getDbInstance();
  const id = `prod-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO affiliate_products (
      id, title, brand, category, body_types_json, aesthetic_tags_json,
      price_display, image_url, affiliate_url, styling_note, active,
      clicks, impressions, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?)
  `).run(
    id,
    input.title.trim(),
    input.brand.trim(),
    input.category,
    JSON.stringify(input.bodyTypes),
    JSON.stringify(input.aestheticTags),
    input.priceDisplay.trim(),
    input.imageUrl.trim(),
    input.affiliateUrl.trim(),
    input.stylingNote.trim(),
    input.active === false ? 0 : 1,
    now,
    now
  );
  return getProductById(id)!;
}

export function updateProduct(id: string, input: Partial<ProductInput>): AffiliateProduct | null {
  const existing = getProductById(id);
  if (!existing) return null;

  const db = getDbInstance();
  const now = new Date().toISOString();
  db.prepare(`
    UPDATE affiliate_products SET
      title = ?,
      brand = ?,
      category = ?,
      body_types_json = ?,
      aesthetic_tags_json = ?,
      price_display = ?,
      image_url = ?,
      affiliate_url = ?,
      styling_note = ?,
      active = ?,
      updated_at = ?
    WHERE id = ?
  `).run(
    (input.title ?? existing.title).trim(),
    (input.brand ?? existing.brand).trim(),
    input.category ?? existing.category,
    JSON.stringify(input.bodyTypes ?? existing.bodyTypes),
    JSON.stringify(input.aestheticTags ?? existing.aestheticTags),
    (input.priceDisplay ?? existing.priceDisplay).trim(),
    (input.imageUrl ?? existing.imageUrl).trim(),
    (input.affiliateUrl ?? existing.affiliateUrl).trim(),
    (input.stylingNote ?? existing.stylingNote).trim(),
    (input.active ?? existing.active) ? 1 : 0,
    now,
    id
  );
  return getProductById(id);
}

export function deleteProduct(id: string): boolean {
  const db = getDbInstance();
  const res = db.prepare('DELETE FROM affiliate_products WHERE id = ?').run(id);
  return res.changes > 0;
}

export function incrementProductImpressions(productIds: string[]): void {
  const uniqueIds = Array.from(new Set(productIds.filter(Boolean)));
  if (uniqueIds.length === 0) return;

  const db = getDbInstance();
  const stmt = db.prepare(
    'UPDATE affiliate_products SET impressions = impressions + 1 WHERE id = ?'
  );
  const tx = db.transaction(() => {
    for (const id of uniqueIds) {
      stmt.run(id);
    }
  });
  tx();
}

export function recordProductClick(
  productId: string,
  source = 'direct',
  lookTitle = ''
): AffiliateProduct | null {
  const db = getDbInstance();
  const product = getProductById(productId);
  if (!product) return null;

  const tx = db.transaction(() => {
    db.prepare('UPDATE affiliate_products SET clicks = clicks + 1 WHERE id = ?').run(
      productId
    );
    db.prepare(
      'INSERT INTO click_events (id, product_id, source, look_title, created_at) VALUES (?, ?, ?, ?, ?)'
    ).run(
      `clk-${crypto.randomUUID().slice(0, 10)}`,
      productId,
      source,
      lookTitle,
      new Date().toISOString()
    );
  });
  tx();

  return getProductById(productId);
}

interface LookbookRow {
  id: string;
  title: string;
  category: string;
  season: string;
  image_url: string;
  aspect_ratio: string;
  summary: string;
  styling_breakdown: string;
  client_note: string;
  product_ids_json: string;
  sort_order: number;
}

export function getLookbookWithProducts(): LookbookItem[] {
  const db = getDbInstance();
  const lookRows = db
    .prepare('SELECT * FROM lookbook_items ORDER BY sort_order ASC')
    .all() as LookbookRow[];

  const allProducts = getAllProducts();
  const productMap = new Map<string, AffiliateProduct>();
  for (const prod of allProducts) {
    productMap.set(prod.id, prod);
  }

  return lookRows.map((row) => {
    const productIds = JSON.parse(row.product_ids_json) as string[];
    const joinedProducts = productIds
      .map((pid) => productMap.get(pid))
      .filter((p): p is AffiliateProduct => Boolean(p && p.active));

    return {
      id: row.id,
      title: row.title,
      category: row.category as LookbookCategory,
      season: row.season,
      imageUrl: row.image_url,
      aspectRatio: row.aspect_ratio as 'tall' | 'portrait' | 'square',
      summary: row.summary,
      stylingBreakdown: row.styling_breakdown,
      clientNote: row.client_note,
      productIds,
      products: joinedProducts,
    };
  });
}

export function recordStylistSession(params: {
  bodyType: BodyType;
  aesthetic: AestheticVibe;
  occasion: string;
  garmentCategories: string[];
  garmentCount: number;
  aiMode: 'gemini' | 'atelier_curated';
}): string {
  const db = getDbInstance();
  const id = `sess-${crypto.randomUUID().slice(0, 10)}`;
  db.prepare(`
    INSERT INTO stylist_sessions (
      id, body_type, aesthetic, occasion, garment_categories_json,
      garment_count, ai_mode, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    params.bodyType,
    params.aesthetic,
    params.occasion,
    JSON.stringify(params.garmentCategories),
    params.garmentCount,
    params.aiMode,
    new Date().toISOString()
  );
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
  const db = getDbInstance();
  const id = `cons-${crypto.randomUUID().slice(0, 8)}`;
  const createdAt = new Date().toISOString();
  db.prepare(`
    INSERT INTO consultations (
      id, name, email, phone, service, preferred_date, notes, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    input.name.trim(),
    input.email.trim(),
    input.phone.trim(),
    input.service.trim(),
    input.preferredDate.trim(),
    input.notes.trim(),
    createdAt
  );
  return {
    id,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    service: input.service.trim(),
    preferredDate: input.preferredDate.trim(),
    notes: input.notes.trim(),
    createdAt,
  };
}

export function getAnalyticsSummary(): AnalyticsSummary {
  const db = getDbInstance();
  const sessionRows = db
    .prepare('SELECT garment_categories_json FROM stylist_sessions')
    .all() as Array<{ garment_categories_json: string }>;

  const categoryCounts = new Map<string, number>();
  for (const row of sessionRows) {
    try {
      const cats = JSON.parse(row.garment_categories_json) as string[];
      for (const cat of cats) {
        categoryCounts.set(cat, (categoryCounts.get(cat) ?? 0) + 1);
      }
    } catch {
      // ignore malformed historical rows
    }
  }

  const garmentDistribution = Array.from(categoryCounts.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);

  const products = getAllProducts();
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

  const consultationRows = db
    .prepare('SELECT * FROM consultations ORDER BY created_at DESC LIMIT 20')
    .all() as Array<{
    id: string;
    name: string;
    email: string;
    phone: string;
    service: string;
    preferred_date: string;
    notes: string;
    created_at: string;
  }>;

  const recentConsultations: ConsultationBooking[] = consultationRows.map((c) => ({
    id: c.id,
    name: c.name,
    email: c.email,
    phone: c.phone,
    service: c.service,
    preferredDate: c.preferred_date,
    notes: c.notes,
    createdAt: c.created_at,
  }));

  return {
    totalSessions: sessionRows.length,
    totalClicks,
    totalImpressions,
    overallCtr,
    activeProductsCount: products.filter((p) => p.active).length,
    garmentDistribution,
    productPerformance,
    recentConsultations,
  };
}
