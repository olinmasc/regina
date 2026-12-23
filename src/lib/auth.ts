import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'rp_admin_session';

export function getAdminPassword(): string {
  const raw = process.env.ADMIN_PASSWORD;
  if (!raw) return 'regina2026';
  const trimmed = raw.trim().replace(/^(['"])(.*)\1$/, '$2').trim();
  return trimmed || 'regina2026';
}

function getSigningSecret(): string {
  return crypto
    .createHash('sha256')
    .update(`regina-pinto-atelier::${getAdminPassword()}`)
    .digest('hex');
}

export function createAdminSessionToken(): string {
  const issuedAt = Date.now().toString();
  const signature = crypto
    .createHmac('sha256', getSigningSecret())
    .update(issuedAt)
    .digest('hex');
  return `${issuedAt}.${signature}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [issuedAt, providedSig] = parts;
  if (!issuedAt || !providedSig) return false;

  const issuedMs = Number(issuedAt);
  if (!Number.isFinite(issuedMs)) return false;

  // 7-day token expiry
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  if (Date.now() - issuedMs > sevenDaysMs) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(issuedAt)
    .digest('hex');

  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length) return false;

  return crypto.timingSafeEqual(a, b);
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = getAdminPassword();
  const a = Buffer.from(candidate.trim(), 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
