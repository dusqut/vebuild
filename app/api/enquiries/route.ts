import { NextRequest, NextResponse } from 'next/server';
import { dispatchLeadNotifications } from '@/lib/leads/notifications';
import { createLead } from '@/lib/leads/storage';
import { validateCreateLeadPayload } from '@/lib/leads/validation';
import { checkRateLimit, getClientIp } from '@/lib/security/rate-limit';

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit('enquiries-post', ip, 6, 15 * 60 * 1000);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            'Too many enquiries submitted from this connection. Please wait a few minutes or message us directly on WhatsApp.',
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfterSeconds) },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, message: 'Invalid JSON request body.' },
        { status: 400 }
      );
    }

    const validation = validateCreateLeadPayload(rawBody);

    if (validation.spamDetected) {
      // Return generic success-like response without storing spam
      return NextResponse.json(
        {
          ok: true,
          message: 'Thank you. Your enquiry has been received.',
          referenceCode: 'VB-RECEIVED',
        },
        { status: 200 }
      );
    }

    if (!validation.ok || !validation.data) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please review the highlighted fields and try again.',
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    const lead = await createLead(validation.data);
    const notifications = await dispatchLeadNotifications(lead);

    return NextResponse.json(
      {
        ok: true,
        message:
          'Thank you. Your enquiry has been received and logged by our team.',
        referenceCode: lead.referenceCode,
        notifications: {
          emailConfigured: notifications.emailProvider !== 'none',
          acknowledgementSent: notifications.customerAckSent,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Enquiry submission failed:', error);
    return NextResponse.json(
      {
        ok: false,
        message:
          'We could not process your enquiry right now. Please try again or reach us directly via WhatsApp or email.',
      },
      { status: 500 }
    );
  }
}
