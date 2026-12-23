import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createConsultation, updateConsultationNotification } from '@/lib/db';
import { notifyClientOfConsultation } from '@/lib/notifications';

const consultationSchema = z.object({
  name: z.string().min(2, 'Name is required').max(120),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(5, 'Phone number is required').max(40),
  service: z.string().min(2, 'Service is required').max(120),
  preferredDate: z.string().max(40).optional().default('Flexible'),
  notes: z.string().max(1000).optional().default(''),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = consultationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Please check your consultation details.',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const booking = createConsultation({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      service: parsed.data.service,
      preferredDate: parsed.data.preferredDate || 'Flexible',
      notes: parsed.data.notes || '',
    });

    const origin = req.headers.get('origin') || req.nextUrl.origin;
    const notification = await notifyClientOfConsultation(booking, origin);

    if (notification.sent && notification.channels.length > 0) {
      const label = notification.channels.join(', ');
      updateConsultationNotification(booking.id, label);
      booking.notifiedVia = label;
    }

    return NextResponse.json({ booking, notification }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/consultations]', err);
    return NextResponse.json(
      { error: 'Unable to save consultation request.' },
      { status: 500 }
    );
  }
}
