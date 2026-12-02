// The build supplies the exact same-origin assets for this release.
const files = new Set(["/assets/BottomSheet-rim83aWu.js","/assets/ListItem-C_RHuQNv.js","/assets/MenuBottomSheet-bAmbyjJ6.js","/assets/MenuBottomSheetActionList-A8buZPy2.js","/assets/SpacePanel-CEMOzSMt.js","/assets/SwipeActionsLayer-DqSOpH5d.js","/assets/Tooltip-BFBUB2cM.js","/assets/VelocityTracker-DqL3Q-hh.js","/assets/drive-folder-CV0ZmGsv.js","/assets/drive-request-DzfPbq-T.js","/assets/focusOutline.stylex-z_EXlTfg.js","/assets/geometry-5z6IA5gD.js","/assets/google-g-CpxN0HWb.png","/assets/hosyvault-BidIm9Zz.svg","/assets/index-DyGxdyhD.css","/assets/index-Zf_4ryyb.js","/assets/inputHold-CZz_bEUT.js","/assets/presentation-C74xb3Wf.js","/assets/react-runtime-C1iE8mnY.js","/assets/reducedMotion-FP8w6HVc.js","/assets/rolldown-runtime-XKyaHtl9.js","/assets/scrollingAncestor-DLIEaX7V.js","/assets/space-crypto.worker-M0AE7fdd.js","/assets/useMergedRefs-DAxfyDgK.js","/index.html","/manifest.webmanifest","/policy.css","/privacy.html","/pwa/icon-180.png","/pwa/icon-192.png","/pwa/icon-512.png","/pwa/splash.webp","/terms.html"]);
const cacheName = 'hosyvault-shell-' + "51a24e065984cd4b6a1b";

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
