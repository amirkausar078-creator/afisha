'use client';
import { useEffect } from 'react';
export default function Register() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js');
    navigator.serviceWorker.ready.then(async () => {
      const cache = await caches.open('afisha-v1');
      const urls = performance.getEntriesByType('resource').map(r => r.name).filter(u => u.includes('/_next/static/'));
      await Promise.allSettled([...urls, location.href].map(u => cache.add(u)));
    });
  }, []);
  return null;
}
