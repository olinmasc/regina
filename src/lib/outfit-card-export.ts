import { DetectedGarment } from '@/types';

export interface OutfitCardExportParams {
  outfitTitle: string;
  subtitle: string;
  reason: string;
  stylingTip: string;
  items: DetectedGarment[];
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
): number {
  const words = text.split(/\s+/);
  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lineCount += 1;
      if (lineCount >= maxLines) {
        ctx.fillText(`${line.slice(0, -1)}…`, x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export async function renderOutfitCardBlob(
  params: OutfitCardExportParams
): Promise<Blob> {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  // Cream background
  ctx.fillStyle = '#FAF8F5';
  ctx.fillRect(0, 0, W, H);

  // Soft blush top band
  ctx.fillStyle = '#F5ECE8';
  ctx.fillRect(0, 0, W, 220);

  // Subtle outer frame
  ctx.strokeStyle = '#E6E1D9';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 32);
  ctx.stroke();

  // Brand header: Regina Pinto logo + name
  const logoImg = await loadImage('/images/regina-logo.png');
  if (logoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(108, 118, 38, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(logoImg, 70, 80, 76, 76);
    ctx.restore();
    ctx.strokeStyle = '#E6E1D9';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(108, 118, 38, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = '#1F1F1F';
  ctx.font = '600 40px Georgia, serif';
  ctx.fillText('Regina Pinto', 168, 116);

  ctx.fillStyle = '#793F49';
  ctx.font = '500 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('PERSONAL STYLING · OUTFIT CARD', 168, 148);

  // Outfit Title & Subtitle
  ctx.fillStyle = '#1F1F1F';
  ctx.font = '600 54px Georgia, serif';
  const nextY = drawWrappedText(ctx, params.outfitTitle, 76, 290, W - 152, 62, 2);

  ctx.fillStyle = '#57534E';
  ctx.font = '400 28px system-ui, -apple-system, sans-serif';
  ctx.fillText(params.subtitle, 76, nextY + 8);

  // Garment grid
  const visibleItems = params.items.slice(0, 4);
  const cols = visibleItems.length <= 2 ? visibleItems.length || 1 : 2;
  const rows = Math.ceil(visibleItems.length / cols);
  const gridTop = nextY + 54;
  const gridHeight = rows === 1 ? 470 : 540;
  const gap = 28;
  const cardW = (W - 152 - gap * (cols - 1)) / cols;
  const cardH = (gridHeight - gap * (rows - 1)) / rows;

  const loaded = await Promise.all(
    visibleItems.map((it) => loadImage(it.cutoutDataUrl || it.imageDataUrl))
  );

  for (let i = 0; i < visibleItems.length; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = 76 + col * (cardW + gap);
    const y = gridTop + row * (cardH + gap);

    // Card background
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, x, y, cardW, cardH, 24);
    ctx.fill();
    ctx.strokeStyle = '#E6E1D9';
    ctx.lineWidth = 2;
    ctx.stroke();

    const img = loaded[i];
    const imgAreaH = cardH - 64;
    if (img) {
      const pad = 18;
      const maxW = cardW - pad * 2;
      const maxH = imgAreaH - pad * 2;
      const ratio = Math.min(maxW / img.width, maxH / img.height);
      const dw = img.width * ratio;
      const dh = img.height * ratio;
      ctx.drawImage(img, x + (cardW - dw) / 2, y + pad + (maxH - dh) / 2, dw, dh);
    }

    // Label footer strip
    ctx.strokeStyle = '#E6E1D9';
    ctx.beginPath();
    ctx.moveTo(x, y + imgAreaH);
    ctx.lineTo(x + cardW, y + imgAreaH);
    ctx.stroke();

    ctx.fillStyle = '#1F1F1F';
    ctx.font = '500 22px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    const label = visibleItems[i].shortName.slice(0, 28);
    ctx.fillText(label, x + cardW / 2, y + imgAreaH + 40);
    ctx.textAlign = 'left';
  }

  // Reason & Tip panel
  const infoY = gridTop + gridHeight + 36;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, 76, infoY, W - 152, Math.max(180, H - infoY - 120), 24);
  ctx.fill();
  ctx.strokeStyle = '#E6E1D9';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#793F49';
  ctx.font = '600 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('WHY IT WORKS', 110, infoY + 46);

  ctx.fillStyle = '#1F1F1F';
  ctx.font = '400 26px system-ui, -apple-system, sans-serif';
  const tipStartY = drawWrappedText(
    ctx,
    params.reason,
    110,
    infoY + 86,
    W - 220,
    36,
    3
  );

  ctx.fillStyle = '#57534E';
  ctx.font = '400 23px system-ui, -apple-system, sans-serif';
  drawWrappedText(
    ctx,
    `Tip: ${params.stylingTip}`,
    110,
    tipStartY + 14,
    W - 220,
    32,
    2
  );

  // Subtle watermark footer
  ctx.fillStyle = '#793F49';
  ctx.font = '500 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    'Styled with Regina Pinto · Personal Styling & Image Workshops',
    W / 2,
    H - 68
  );
  ctx.textAlign = 'left';

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to generate outfit card image.'));
      },
      'image/png',
      0.95
    );
  });
}

function safeFileName(title: string): string {
  return `regina-pinto-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'outfit'}.png`;
}

export async function downloadOutfitCard(
  params: OutfitCardExportParams
): Promise<void> {
  const blob = await renderOutfitCardBlob(params);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = safeFileName(params.outfitTitle);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function shareOutfitCard(
  params: OutfitCardExportParams
): Promise<'shared' | 'downloaded'> {
  const blob = await renderOutfitCardBlob(params);
  const fileName = safeFileName(params.outfitTitle);
  const file = new File([blob], fileName, { type: 'image/png' });

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: `${params.outfitTitle} — Regina Pinto`,
        text: `${params.outfitTitle} (${params.subtitle})`,
        files: [file],
      });
      return 'shared';
    } catch {
      // User dismissed or share unavailable; fallback to download?
      return 'shared';
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'downloaded';
}
