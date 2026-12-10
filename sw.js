const cachePrefix = 'radio-toolbox:' + self.registration.scope + ':';
const cacheName = cachePrefix + 'v1';
const shell = [
  './index.html', './style.css', './radios.js', './app.js', './offline.js',
  './manifest.webmanifest', './icons/radio-180.png', './icons/radio-192.png', './icons/radio-512.png'
];
const shellUrls = new Set(shell.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(shell.map(path => new Request(path, {cache: 'reload'})));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const scope = self.registration.scope;
  const url = new URL(event.request.url);
  url.hash = '';
  url.search = '';
  if (event.request.mode === 'navigate' && (url.href === scope || url.href === scope + 'index.html')) {
    event.respondWith(fromShell(scope + 'index.html'));
  } else if (shellUrls.has(url.href)) {
    event.respondWith(fromShell(event.request.url));
  }
});

async function fromShell(url) {
  const cache = await caches.open(cacheName);
  return (await cache.match(url)) || fetch(url);
}
