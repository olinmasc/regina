// Optional, lazy-loaded background removal that runs ONLY on already-resized
// images (<= 1024px) inside /stylist and never blocks item detection or outfits.

export async function removeBackgroundOptional(
  resizedDataUrl: string,
  onProgress?: (message: string) => void
): Promise<string> {
  onProgress?.('Loading background tool...');
  const response = await fetch(resizedDataUrl);
  const inputBlob = await response.blob();

  const timeoutPromise = new Promise<never>((_, reject) => {
    window.setTimeout(
      () => reject(new Error('Background removal took too long. Keeping original photo.')),
      30000
    );
  });

  const cutoutBlob = await Promise.race([
    (async () => {
      const mod = await import('@imgly/background-removal');
      return mod.removeBackground(inputBlob, {
        progress: (_key: string, current: number, total: number) => {
          if (total > 0 && onProgress) {
            const pct = Math.min(100, Math.round((current / total) * 100));
            onProgress(`Cleaning background (${pct}%)...`);
          }
        },
        output: { format: 'image/png', quality: 0.85 },
      });
    })(),
    timeoutPromise,
  ]);

  const url = URL.createObjectURL(cutoutBlob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read cutout image.'));
      el.src = url;
    });
    const maxDim = 900;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable.');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(url);
  }
}
