import { NextRequest, NextResponse } from 'next/server';
import webpush from 'web-push';
import { z } from 'zod';
import { adminDb } from '@/lib/firebase-admin';

const BroadcastRequestSchema = z.object({
  employerId: z.string().trim().min(1).max(128).regex(/^[a-zA-Z0-9_-]+$/),
  shiftId: z.string().trim().min(1).max(128).regex(/^[a-zA-Z0-9_-]+$/).optional(),
  date: z.string().trim().max(64).optional(),
  time: z.string().trim().max(64).optional(),
});

let vapidConfigured = false;
const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim();
const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY?.trim();

if (vapidPublicKey && vapidPrivateKey) {
  try {
    webpush.setVapidDetails(
      'mailto:operations@directcarehub.ca',
      vapidPublicKey,
      vapidPrivateKey
    );
    vapidConfigured = true;
  } catch (e) {
    console.error('VAPID configuration error:', e);
  }
}

export async function POST(req: NextRequest) {
  try {
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }

    const parsed = BroadcastRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid SOS broadcast parameters' },
        { status: 400 }
      );
    }

    const { employerId, shiftId, date, time } = parsed.data;

    if (!vapidConfigured) {
      return NextResponse.json(
        {
          error: 'Web Push VAPID credentials are not configured on the server.',
          configured: false,
        },
        { status: 503 }
      );
    }

    // 1. Fetch backup attendants linked to this employer
    const attendantsSnapshot = await adminDb
      .collection('users')
      .where('role', '==', 'attendant')
      .get();

    const pushPromises: Promise<unknown>[] = [];
    const docs = Array.isArray(attendantsSnapshot?.docs) ? attendantsSnapshot.docs : [];

    // 2. Iterate through attendants and their registered devices
    docs.forEach((doc: { data: () => Record<string, unknown> }) => {
      const data = doc.data() || {};
      const subscriptions = Array.isArray(data.push_subscriptions)
        ? (data.push_subscriptions as webpush.PushSubscription[])
        : [];

      const payload = JSON.stringify({
        title: '🚨 URGENT: Shift Coverage Needed',
        body: `Emergency relief requested for ${date || 'Today'} at ${time || 'ASAP'}. First to claim secures the shift.`,
        url: `/dashboard/shifts/claim/${shiftId || 'emergency'}`,
      });

      subscriptions.forEach((sub: webpush.PushSubscription) => {
        if (!sub?.endpoint) return;
        pushPromises.push(
          webpush.sendNotification(sub, payload).catch((err: { statusCode?: number }) => {
            if (err?.statusCode === 410) {
              console.warn('Expired push subscription encountered for employer:', employerId);
            } else {
              console.error('Push notification delivery failed:', err);
            }
          })
        );
      });
    });

    await Promise.all(pushPromises);

    return NextResponse.json({ success: true, alerted: pushPromises.length }, { status: 200 });
  } catch (error) {
    console.error('SOS Broadcast Failed:', error);
    return NextResponse.json({ error: 'Failed to broadcast SOS' }, { status: 500 });
  }
}
