import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { isAdminAuthenticated } from '@/lib/auth';

const ALLOWED_MIME: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: 'No image file provided.' },
        { status: 400 }
      );
    }

    const ext = ALLOWED_MIME[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: 'Unsupported format. Please upload JPG, PNG, or WEBP.' },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'Image must be 5 MB or smaller.' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // On Vercel serverless, public/ is read-only; return a crisp data URL directly
    if (process.env.VERCEL === '1') {
      return NextResponse.json(
        { url: `data:${file.type};base64,${buffer.toString('base64')}` },
        { status: 201 }
      );
    }

    try {
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }
      const filename = `${crypto.randomUUID()}.${ext}`;
      const targetPath = path.join(uploadsDir, filename);
      fs.writeFileSync(targetPath, buffer);
      return NextResponse.json({ url: `/uploads/${filename}` }, { status: 201 });
    } catch {
      return NextResponse.json(
        { url: `data:${file.type};base64,${buffer.toString('base64')}` },
        { status: 201 }
      );
    }
  } catch (err) {
    console.error('[POST /api/admin/upload]', err);
    return NextResponse.json(
      { error: 'Failed to upload image.' },
      { status: 500 }
    );
  }
}
