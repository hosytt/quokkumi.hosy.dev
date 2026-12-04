// The build supplies the exact same-origin assets for this release.
const files = new Set(["/assets/BottomSheet-2AL4s6LF.js","/assets/GestureHost-Daa7-l8q.js","/assets/ListItem-B0gjZPNE.js","/assets/MenuBottomSheet-UKFZFa8t.js","/assets/MenuBottomSheetActionList-F-W1tfJm.js","/assets/SpacePanel-922cOozs.js","/assets/SpacePanel-CEpIIUjD.css","/assets/SwipeActionsLayer-CanyRa8X.js","/assets/Tooltip-Cm1emuEa.js","/assets/drive-folder-D9UWCAlL.js","/assets/drive-request-DZd_KEGJ.js","/assets/focusOutline.stylex-LLobnnm9.js","/assets/google-g-CpxN0HWb.png","/assets/hosyvault-BidIm9Zz.svg","/assets/index-BKFTm4_n.css","/assets/index-Bq0d8gvo.js","/assets/linearEasing-BImdAWtc.js","/assets/react-runtime-DCTAcUCH.js","/assets/resolveSnapPoint-9uamIdMT.js","/assets/rolldown-runtime-WkwZ5CU-.js","/assets/scrollingAncestor-CO2-hjpp.js","/assets/space-crypto.worker-Bn2b6K9j.js","/assets/springs-DU627yV5.js","/assets/useMergedRefs-DkQf0_eF.js","/index.html","/manifest.webmanifest","/policy.css","/privacy.html","/pwa/icon-180.png","/pwa/icon-192.png","/pwa/icon-512.png","/pwa/splash.webp","/terms.html"]);
const cacheName = 'hosyvault-shell-' + "8fb2c26457eff06ebf77";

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
