'use client';

import { useState, useEffect } from 'react';
import { Bell, BellOff, Loader2 } from 'lucide-react';
import { doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebaseConfig';

const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim() || '';

// Helper to convert VAPID string for the PushManager
function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export default function SosPushEnabler({ attendantId }: { attendantId: string }) {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window) {
      navigator.serviceWorker.ready.then((registration) => {
        registration.pushManager.getSubscription().then((subscription) => {
          setIsSubscribed(!!subscription);
        });
      }).catch(err => {
        console.warn('Push manager check skipped:', err);
      });
    }
  }, []);

  const handleSubscribe = async () => {
    setLoading(true);
    setStatusMessage(null);
    try {
      if (!VAPID_PUBLIC_KEY) {
        setStatusMessage('Push notifications are not configured for this environment yet.');
        setLoading(false);
        return;
      }

      if (!('Notification' in window)) {
        setStatusMessage('This browser does not support desktop notifications.');
        setLoading(false);
        return;
      }

      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        setStatusMessage('Push notifications were denied. Please enable them in browser settings.');
        setLoading(false);
        return;
      }

      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
      });

      // Save the subscription object array to Firestore
      try {
        const attendantRef = doc(db, 'users', attendantId);
        await updateDoc(attendantRef, {
          push_subscriptions: arrayUnion(JSON.parse(JSON.stringify(subscription)))
        });
      } catch (dbErr) {
        console.warn('Firestore update skipped (demo mode):', dbErr);
      }

      setIsSubscribed(true);
    } catch (error) {
      console.error('Failed to subscribe to Web Push:', error);
      setStatusMessage('Unable to enable SOS push alerts right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <button
        id="sos-push-enabler-button"
        onClick={handleSubscribe}
        disabled={isSubscribed || loading}
        className={`flex items-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
          isSubscribed
            ? 'bg-emerald-100 text-emerald-800 cursor-default'
            : 'bg-[#0224bb] text-white hover:bg-blue-800'
        }`}
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : isSubscribed ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
        {isSubscribed ? 'SOS Alerts Active' : 'Enable Emergency SOS Alerts'}
      </button>
      {statusMessage && (
        <p className="text-xs text-amber-600 font-medium" role="status">
          {statusMessage}
        </p>
      )}
    </div>
  );
}
