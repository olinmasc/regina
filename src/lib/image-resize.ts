import { ImageQualityStats } from '@/types';

export interface ResizedPhotoResult {
  dataUrl: string;
  stats: ImageQualityStats;
  resizeTimeMs: number;
}

export async function resizeImageTo1024(
  file: File | Blob,
  maxDim = 1024,
  quality = 0.82
): Promise<ResizedPhotoResult> {
  const start = performance.now();
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read this image file.'));
      el.src = objectUrl;
    });

    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Image processing is not available in this browser.');

    ctx.drawImage(img, 0, 0, width, height);
    const dataUrl = canvas.toDataURL('image/jpeg', quality);

    // Quick sample of luminance & contrast on a tiny thumbnail (~2ms)
    const sampleSize = 64;
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = sampleSize;
    sampleCanvas.height = sampleSize;
    const sCtx = sampleCanvas.getContext('2d');
    let meanLuminance = 128;
    let stdDev = 40;

    if (sCtx) {
      sCtx.drawImage(canvas, 0, 0, sampleSize, sampleSize);
      const { data } = sCtx.getImageData(0, 0, sampleSize, sampleSize);
      const count = sampleSize * sampleSize;
      let sum = 0;
      const lums = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];
        const l = 0.299 * r + 0.587 * g + 0.114 * b;
        lums[i] = l;
        sum += l;
      }

      meanLuminance = sum / count;
      let variance = 0;
      for (let i = 0; i < count; i++) {
        const diff = lums[i] - meanLuminance;
        variance += diff * diff;
      }
      stdDev = Math.sqrt(variance / count);
    }

    const base64Bytes = Math.round((dataUrl.length * 3) / 4);

    return {
      dataUrl,
      stats: {
        width,
        height,
        meanLuminance: Math.round(meanLuminance),
        stdDev: Math.round(stdDev),
        byteSize: base64Bytes,
      },
      resizeTimeMs: Math.round(performance.now() - start),
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function isClearlyUnusablePhoto(stats: ImageQualityStats): string | null {
  if (stats.meanLuminance < 28) {
    return 'This photo looks too dark to see the item clearly. Please retake it in brighter light.';
  }
  if (stats.stdDev < 7) {
    return 'This photo looks blank or too blurry to identify a piece of clothing. Please upload a clearer photo.';
  }
  return null;
}
