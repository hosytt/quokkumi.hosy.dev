// The build supplies the exact same-origin assets for this release.
const files = new Set(["/assets/BottomSheet-D68vpzGx.js","/assets/GestureHost-Ddrs0AM2.js","/assets/ListItem-BjipfHr-.js","/assets/MenuBottomSheet-CSsoZNx4.js","/assets/MenuBottomSheetActionList-BSV34Pm0.js","/assets/SpacePanel-C9OR7GLm.js","/assets/SpacePanel-CEpIIUjD.css","/assets/SwipeActionsLayer-CueVGxa1.js","/assets/Tooltip-Cr74NYhW.js","/assets/drive-folder-DeeSvZFV.js","/assets/drive-request-jjkHjD2i.js","/assets/focusOutline.stylex-LLobnnm9.js","/assets/google-g-CpxN0HWb.png","/assets/hosyvault-BidIm9Zz.svg","/assets/index-CmT-Vxyd.css","/assets/index-Dbm_Qu4d.js","/assets/linearEasing-BImdAWtc.js","/assets/react-runtime-DCTAcUCH.js","/assets/resolveSnapPoint-CHBjuQfq.js","/assets/rolldown-runtime-WkwZ5CU-.js","/assets/scrollingAncestor-CO2-hjpp.js","/assets/space-crypto.worker-Bn2b6K9j.js","/assets/springs-DU627yV5.js","/assets/useMergedRefs-DkQf0_eF.js","/index.html","/manifest.webmanifest","/policy.css","/privacy.html","/pwa/icon-180.png","/pwa/icon-192.png","/pwa/icon-512.png","/pwa/splash.webp","/terms.html"]);
const cacheName = 'hosyvault-shell-' + "ea767afc23f8f10cb196";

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
