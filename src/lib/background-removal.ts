export async function compressImageToDataUrl(
  input: File | Blob,
  maxDim = 900
): Promise<string> {
  const objectUrl = URL.createObjectURL(input);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode image'));
      el.src = objectUrl;
    });

    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D unavailable');

    ctx.drawImage(img, 0, 0, width, height);
    // Preserve transparency if input is PNG cutout; otherwise crisp JPEG
    const isPng = input.type === 'image/png';
    return isPng
      ? canvas.toDataURL('image/png')
      : canvas.toDataURL('image/jpeg', 0.86);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function removeGarmentBackground(
  file: File
): Promise<{ dataUrl: string; cutoutApplied: boolean }> {
  const fallbackDataUrl = await compressImageToDataUrl(file, 900);

  try {
    const timeoutPromise = new Promise<never>((_, reject) => {
      window.setTimeout(
        () => reject(new Error('Background removal timed out')),
        25000
      );
    });

    const cutoutBlob = await Promise.race([
      (async () => {
        const mod = await import('@imgly/background-removal');
        return mod.removeBackground(file, {
          output: { format: 'image/png', quality: 0.9 },
        });
      })(),
      timeoutPromise,
    ]);

    const cutoutDataUrl = await compressImageToDataUrl(cutoutBlob, 900);
    return { dataUrl: cutoutDataUrl, cutoutApplied: true };
  } catch (err) {
    console.warn('[background-removal] Using clean original image fallback:', err);
    return { dataUrl: fallbackDataUrl, cutoutApplied: false };
  }
}
