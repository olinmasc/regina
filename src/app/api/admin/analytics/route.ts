import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { getAnalyticsSummary } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const analytics = getAnalyticsSummary();
    return NextResponse.json({ analytics });
  } catch (err) {
    console.error('[GET /api/admin/analytics]', err);
    return NextResponse.json(
      { error: 'Unable to load analytics.' },
      { status: 500 }
    );
  }
}
