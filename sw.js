// The build supplies the exact same-origin assets for this release.
const files = new Set(["/assets/BottomSheet-BtDvEgDJ.js","/assets/ListItem-Cm_-cnme.js","/assets/MenuBottomSheet-DRtUp0zn.js","/assets/MenuBottomSheetActionList-DEgFUhql.js","/assets/SpacePanel-DAr73FN8.js","/assets/SwipeActionsLayer-BS1eQRV8.js","/assets/Tooltip-cGKpfM09.js","/assets/VelocityTracker-DqL3Q-hh.js","/assets/drive-folder-CCArH1VU.js","/assets/drive-request-oY0vD-OF.js","/assets/focusOutline.stylex-z_EXlTfg.js","/assets/geometry-Bz02-WMO.js","/assets/google-g-CpxN0HWb.png","/assets/hosyvault-BidIm9Zz.svg","/assets/index-CKziF5FW.js","/assets/index-DSOxLzQe.css","/assets/inputHold-CZz_bEUT.js","/assets/presentation-C74xb3Wf.js","/assets/react-runtime-C1iE8mnY.js","/assets/reducedMotion-FP8w6HVc.js","/assets/rolldown-runtime-XKyaHtl9.js","/assets/scrollingAncestor-DLIEaX7V.js","/assets/space-crypto.worker-M0AE7fdd.js","/assets/useMergedRefs-DAxfyDgK.js","/index.html","/manifest.webmanifest","/policy.css","/privacy.html","/pwa/icon-180.png","/pwa/icon-192.png","/pwa/icon-512.png","/pwa/splash.webp","/terms.html"]);
const cacheName = 'hosyvault-shell-' + "a99d2dbfa59de4be59a9";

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
