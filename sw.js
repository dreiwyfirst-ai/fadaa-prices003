// Service worker بسيط: يجعل الموقع قابلاً للتثبيت كتطبيق، بدون تخزين أي بيانات
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method === 'GET' && u.origin === self.location.origin) {
    e.respondWith(
      fetch(e.request).catch(function () {
        return new Response('لا يوجد اتصال بالإنترنت', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })
    );
  }
});
