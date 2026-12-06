const CACHE_NAME = 'umbrella-nabl-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './config.js',
  './vault-data.js',
  './app.js',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  if (event.request.url.includes('script.google.com')) {
    return; // Always fetch live API data
  }
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
