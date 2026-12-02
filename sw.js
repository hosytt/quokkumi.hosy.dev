// The build supplies the exact same-origin assets for this release.
const files = new Set(["/assets/BottomSheet-DoE95UWO.js","/assets/ListItem-C71HdJkr.js","/assets/MenuBottomSheet-BPLlL5Fz.js","/assets/MenuBottomSheetActionList-q4Ekeiz6.js","/assets/SpacePanel-Pxre11wF.js","/assets/SwipeActionsLayer-CYCm4EkF.js","/assets/Tooltip-DiK30y_a.js","/assets/VelocityTracker-DqL3Q-hh.js","/assets/drive-folder-BByqBwiF.js","/assets/drive-request-CY-A3ZWa.js","/assets/focusOutline.stylex-z_EXlTfg.js","/assets/geometry-CZlOTwqE.js","/assets/google-g-CpxN0HWb.png","/assets/hosyvault-BidIm9Zz.svg","/assets/index-DSOxLzQe.css","/assets/index-r2Liv0np.js","/assets/inputHold-CZz_bEUT.js","/assets/presentation-C74xb3Wf.js","/assets/react-runtime-C1iE8mnY.js","/assets/reducedMotion-FP8w6HVc.js","/assets/rolldown-runtime-XKyaHtl9.js","/assets/scrollingAncestor-DLIEaX7V.js","/assets/space-crypto.worker-M0AE7fdd.js","/assets/useMergedRefs-DAxfyDgK.js","/index.html","/manifest.webmanifest","/policy.css","/privacy.html","/pwa/icon-180.png","/pwa/icon-192.png","/pwa/icon-512.png","/pwa/splash.webp","/terms.html"]);
const cacheName = 'hosyvault-shell-' + "44996a65e027a3b07764";

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll([...files].map(path => new Request(path, { cache: 'reload' })))));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('hosyvault-shell-') && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || request.headers.has('Authorization')) return;
  const path = request.mode === 'navigate' && url.pathname === '/' ? '/index.html' : url.pathname;
  if (!files.has(path)) return;
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(path)) ?? fetch(request)));
});
