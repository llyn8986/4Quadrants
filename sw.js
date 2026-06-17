/* ================================================
   Service Worker — 四象限時間管理法
   快取所有靜態資源，讓 App 離線也能使用
================================================ */
const CACHE = 'quadrant-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// 安裝：預快取資源
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
  self.skipWaiting();
});

// 啟用：清除舊快取
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// 攔截請求：優先用快取，失敗才用網路
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
