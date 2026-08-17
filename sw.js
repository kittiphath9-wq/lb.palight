// sw.js - Lb.Palilight Service Worker
const CACHE_NAME = 'palilight-v1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './images/app_logo.svg',
  './images/hero_mockup.svg',
  './src/app.js',
  './src/supabaseClient.js',
  './src/auth.js',
  './src/sync.js',
  './src/reader.js',
  './src/canvas.js',
  './src/dictionary.js',
  './src/notes.js',
  './src/stats.js',
  './src/search.js',
  './src/pwa.js'
];

// Install Event - Pre-cache Static Assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Pre-caching Lb.Palilight static assets...');
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate Event - Cleanup Old Caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch Event - Hybrid Caching Strategy (Network-First for Supabase, Cache-First for Assets)
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // 1. Supabase API & External Calls -> Network-First
  if (url.origin.includes('supabase.co') || event.request.method !== 'GET') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }

  // 2. Static Assets & Local Files -> Cache-First
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse.status === 200) {
          const cacheCopy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, cacheCopy));
        }
        return networkResponse;
      });
    })
  );
});
