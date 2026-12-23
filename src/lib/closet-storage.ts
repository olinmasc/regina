import { ColourUndertone, DetectedGarment } from '@/types';

const CLOSET_STORAGE_KEY = 'rp_saved_closet_v1';
const UNDERTONE_STORAGE_KEY = 'rp_undertone_v1';

export function loadSavedCloset(): DetectedGarment[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CLOSET_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is DetectedGarment =>
        Boolean(item && typeof item.id === 'string' && typeof item.imageDataUrl === 'string')
    );
  } catch {
    return [];
  }
}

async function compressDataUrl(
  dataUrl: string,
  maxDim = 512,
  quality = 0.68
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * ratio));
      const h = Math.max(1, Math.round(img.height * ratio));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.fillStyle = '#FAF8F5';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export async function saveClosetLocally(
  garments: DetectedGarment[]
): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  const settled = garments.filter(
    (g) => g.analysisStatus !== 'analyzing' && g.analysisStatus !== 'resizing'
  );

  if (settled.length === 0) {
    clearSavedCloset();
    return true;
  }

  // Strip heavy optional cutouts first so quota stays light
  const compactItems: DetectedGarment[] = settled.map((g) => ({
    ...g,
    cutoutDataUrl: undefined,
    cutoutStatus: g.cutoutStatus === 'done' ? 'idle' : g.cutoutStatus,
  }));

  try {
    window.localStorage.setItem(CLOSET_STORAGE_KEY, JSON.stringify(compactItems));
    return true;
  } catch {
    // Quota exceeded: compress thumbnails to 512px JPEG and retry once
    try {
      const smaller = await Promise.all(
        compactItems.map(async (g) => ({
          ...g,
          imageDataUrl: g.imageDataUrl.startsWith('data:image/')
            ? await compressDataUrl(g.imageDataUrl, 512, 0.65)
            : g.imageDataUrl,
        }))
      );
      window.localStorage.setItem(CLOSET_STORAGE_KEY, JSON.stringify(smaller));
      return true;
    } catch {
      return false;
    }
  }
}

export function clearSavedCloset(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CLOSET_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function loadSavedUndertone(): ColourUndertone | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(UNDERTONE_STORAGE_KEY);
    if (raw === 'warm' || raw === 'cool' || raw === 'neutral') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveUndertoneLocally(undertone: ColourUndertone): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(UNDERTONE_STORAGE_KEY, undertone);
  } catch {
    // ignore
  }
}
