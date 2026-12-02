// The build supplies the exact same-origin assets for this release.
const files = new Set(["/assets/BottomSheet-B8U38SQh.js","/assets/GestureHost-BMA0uO2M.js","/assets/ListItem-C2_Hk5-x.js","/assets/MenuBottomSheet-BW0lxQcP.js","/assets/MenuBottomSheetActionList-CX6thZPy.js","/assets/SpacePanel-ciVaam5W.js","/assets/SwipeActionsLayer-B6aTugbR.js","/assets/Tooltip-CQ2_--tB.js","/assets/drive-folder-DEZXydRU.js","/assets/drive-request-CMyByxhe.js","/assets/focusOutline.stylex-LLobnnm9.js","/assets/google-g-CpxN0HWb.png","/assets/hosyvault-BidIm9Zz.svg","/assets/index-BKFTm4_n.css","/assets/index-CH2CAQNE.js","/assets/linearEasing-BImdAWtc.js","/assets/react-runtime-DCTAcUCH.js","/assets/resolveSnapPoint-tylMfOKw.js","/assets/rolldown-runtime-WkwZ5CU-.js","/assets/scrollingAncestor-CO2-hjpp.js","/assets/space-crypto.worker-M0AE7fdd.js","/assets/springs-DU627yV5.js","/assets/useMergedRefs-DkQf0_eF.js","/index.html","/manifest.webmanifest","/policy.css","/privacy.html","/pwa/icon-180.png","/pwa/icon-192.png","/pwa/icon-512.png","/pwa/splash.webp","/terms.html"]);
const cacheName = 'hosyvault-shell-' + "74a1533d17ed539014ae";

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
