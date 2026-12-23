export type StyleGender = 'women' | 'men';

export type ColourUndertone = 'warm' | 'cool' | 'neutral';

export type BodyShape =
  | 'hourglass'
  | 'pear'
  | 'inverted_triangle'
  | 'rectangle'
  | 'apple'
  | 'trapezoid'
  | 'male_inverted_triangle'
  | 'male_rectangle'
  | 'male_triangle'
  | 'oval';

export type BodyType = BodyShape;

export type OccasionType =
  | 'Office / Work'
  | 'Casual / Everyday'
  | 'Dinner / Evening'
  | 'Wedding / Festive'
  | 'Formal Event';

export type IndianWearType =
  | 'Saree'
  | 'Kurta'
  | 'Lehenga'
  | 'Salwar / Churidar'
  | 'Dupatta'
  | 'Blouse / Choli'
  | 'Ethnic Jacket'
  | 'Sherwani'
  | 'Nehru Jacket / Bandhgala'
  | 'Pyjama / Dhoti';

export type WesternWearType =
  | 'Shirt / Top'
  | 'T-Shirt'
  | 'Polo Shirt'
  | 'Trousers / Pants'
  | 'Jeans'
  | 'Shorts'
  | 'Skirt'
  | 'Dress'
  | 'Suit / Tuxedo'
  | 'Blazer / Jacket'
  | 'Sweater / Cardigan'
  | 'Shoes'
  | 'Bag'
  | 'Jewelry / Accessory';

export type GarmentItemType = IndianWearType | WesternWearType;

export type GarmentSlot =
  | 'top'
  | 'bottom'
  | 'full_outfit'
  | 'outerwear'
  | 'footwear'
  | 'accessory'
  | 'dupatta';

export type GarmentCulture = 'indian' | 'western' | 'neutral';

export type FormalityLevel =
  | 'Casual'
  | 'Smart Casual'
  | 'Work / Formal'
  | 'Festive / Evening';

export type GarmentPattern =
  | 'Solid'
  | 'Striped'
  | 'Checked'
  | 'Floral'
  | 'Printed'
  | 'Embroidered'
  | 'Textured'
  | 'Unknown';

export type AnalysisStatus =
  | 'resizing'
  | 'analyzing'
  | 'ready'
  | 'manual'
  | 'unclear'
  | 'error';

export interface ImageQualityStats {
  width: number;
  height: number;
  meanLuminance: number;
  stdDev: number;
  byteSize: number;
}

export interface DetectedGarment {
  id: string;
  imageDataUrl: string;
  cutoutDataUrl?: string;
  cutoutStatus?: 'idle' | 'loading' | 'done' | 'failed';
  stats?: ImageQualityStats;
  analysisStatus: AnalysisStatus;
  analysisError?: string;
  analysisTimeMs?: number;
  isClothing: boolean;
  isClear: boolean;
  clarityMessage?: string;
  itemType: GarmentItemType;
  slot: GarmentSlot;
  culture: GarmentCulture;
  color: string;
  pattern: GarmentPattern;
  fabric: string;
  formality: FormalityLevel;
  shortName: string;
  confirmed: boolean;
}

export interface BodyShapeGuide {
  id: BodyShape;
  gender: StyleGender;
  name: string;
  shortLine: string;
  summary: string;
  fitTips: string[];
  indianWearTips: string[];
}

export interface OutfitResult {
  id: string;
  title: string;
  garmentIds: string[];
  reason: string;
  stylingTip: string;
  notInClosetSuggestions: string[];
  affiliatePicks?: AffiliateProduct[];
}

export interface StylistResultPayload {
  sessionId: string;
  mode: 'gemini' | 'rule_based';
  enoughClothes: boolean;
  missingMessage?: string;
  missingItems?: string[];
  outfits: OutfitResult[];
  undertone?: ColourUndertone;
  note?: string;
}

// Legacy/private admin types retained for /admin compatibility
export type AestheticVibe =
  | 'Executive Power Dressing'
  | 'Old Money Minimalist'
  | 'Contemporary Chic'
  | 'Indo-Western Fusion'
  | 'Evening & Occasion';

export type ProductCategory =
  | 'Top'
  | 'Bottom'
  | 'Outerwear'
  | 'Dress'
  | 'Footwear'
  | 'Bag'
  | 'Jewelry';

export interface AffiliateProduct {
  id: string;
  title: string;
  brand: string;
  category: ProductCategory;
  bodyTypes: BodyType[];
  aestheticTags: AestheticVibe[];
  priceDisplay: string;
  imageUrl: string;
  affiliateUrl: string;
  stylingNote: string;
  active: boolean;
  clicks: number;
  impressions: number;
  createdAt: string;
  updatedAt: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  category: string;
  season: string;
  imageUrl: string;
  aspectRatio: 'tall' | 'portrait' | 'square';
  summary: string;
  stylingBreakdown: string;
  clientNote: string;
  productIds: string[];
  products?: AffiliateProduct[];
}

export interface ConsultationBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  notes: string;
  notifiedVia?: string;
  createdAt: string;
}

export interface AnalyticsSummary {
  totalSessions: number;
  totalClicks: number;
  totalImpressions: number;
  overallCtr: number;
  activeProductsCount: number;
  garmentDistribution: Array<{ category: string; count: number }>;
  productPerformance: Array<{
    id: string;
    title: string;
    brand: string;
    category: string;
    priceDisplay: string;
    clicks: number;
    impressions: number;
    ctr: number;
    active: boolean;
  }>;
  recentConsultations: ConsultationBooking[];
}
