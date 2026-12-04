const CACHE_NAME = 'huyet-le-nam-thien-v3';
const IS_LOCAL_DEV_HOST =
  self.location.hostname === 'localhost' ||
  self.location.hostname === '127.0.0.1' ||
  self.location.hostname === '::1';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((assetUrl) =>
            fetch(assetUrl, { cache: 'no-store' })
              .then((response) => {
                if (response && response.ok) {
                  return cache.put(assetUrl, response);
                }
                return undefined;
              })
              .catch(() => undefined),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((staleKey) => caches.delete(staleKey)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isCacheableAsset(url) {
  if (url.origin === self.location.origin) {
    return (
      url.pathname.endsWith('.js') ||
      url.pathname.endsWith('.css') ||
      url.pathname.endsWith('.webmanifest') ||
      url.pathname.endsWith('.json') ||
      url.pathname.endsWith('.png') ||
      url.pathname.endsWith('.svg') ||
      url.pathname.endsWith('.webp') ||
      url.pathname.endsWith('.woff2') ||
      url.pathname.endsWith('.woff') ||
      url.pathname.includes('/assets/')
    );
  }
  return (
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com'
  );
}

function isHtmlResponse(response) {
  const contentType = response?.headers?.get('content-type') || '';
  return contentType.toLowerCase().includes('text/html');
}

function isNonHtmlAssetPath(pathname) {
  return (
    pathname.endsWith('.js') ||
    pathname.endsWith('.mjs') ||
    pathname.endsWith('.css') ||
    pathname.endsWith('.json') ||
    pathname.endsWith('.webmanifest') ||
    pathname.endsWith('.png') ||
    pathname.endsWith('.svg') ||
    pathname.endsWith('.webp') ||
    pathname.endsWith('.woff2') ||
    pathname.endsWith('.woff')
  );
}

self.addEventListener('fetch', (event) => {
  if (IS_LOCAL_DEV_HOST) return;
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Navigation requests: strict Network-First so new Netlify/GitHub Pages deploys
  // never serve stale cached HTML pointing to deleted JS chunk hashes.
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        try {
          const networkResponse = await fetch(request, { cache: 'no-store' });
          if (networkResponse && networkResponse.ok) {
            cache.put(request, networkResponse.clone()).catch(() => {});
            cache.put('./index.html', networkResponse.clone()).catch(() => {});
            return networkResponse;
          }
          // Fall back to cache only if server returned an error
          const cachedOnErr =
            (await cache.match(request)) ||
            (await cache.match('./index.html')) ||
            (await cache.match('./'));
          return cachedOnErr || networkResponse;
        } catch {
          const cached =
            (await cache.match(request)) ||
            (await cache.match('./index.html')) ||
            (await cache.match('./'));
          if (cached) return cached;
          return new Response('Ngoại tuyến — Không thể tải trò chơi.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          });
        }
      }),
    );
    return;
  }

  if (!isCacheableAsset(url)) return;

  // Static assets: Cache-First with Content-Type safety guard against SPA HTML fallbacks
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request);
      if (cached && !(isNonHtmlAssetPath(url.pathname) && isHtmlResponse(cached))) {
        return cached;
      }

      try {
        const networkResponse = await fetch(request);
        const validToCache =
          networkResponse &&
          (networkResponse.ok || networkResponse.type === 'opaque') &&
          !(isNonHtmlAssetPath(url.pathname) && isHtmlResponse(networkResponse));

        if (validToCache) {
          cache.put(request, networkResponse.clone()).catch(() => {});
        }
        return networkResponse;
      } catch {
        if (cached) return cached;
        return new Response('', { status: 504 });
      }
    }),
  );
});
