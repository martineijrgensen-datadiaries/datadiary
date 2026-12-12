---
layout: null
---
{%- if jekyll.environment == "development" -%}
// DEMO ONLY (empty in production builds). Answers Web SDK-shaped calls to edge.adobedc.net
// locally so the data layer demo shows a real-looking request in DevTools without reaching Adobe.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (event) {
  var url = new URL(event.request.url);
  if (url.hostname !== 'edge.adobedc.net') return;

  var requestId = url.searchParams.get('requestId');
  var response = {
    requestId: requestId,
    handle: [
      { type: 'identity:result',
        payload: [{ id: '12345678901234567890123456789012345678', namespace: { code: 'ECID' } }] },
      { type: 'locationHint:result',
        payload: [{ scope: 'EdgeNetwork', hint: 'irl1', ttlSeconds: 1800 }] },
      { type: 'state:store',
        payload: [{ key: 'kndctr_DEMO_AdobeOrg_identity', value: 'demo', maxAge: 34128000 }] }
    ]
  };
  event.respondWith(new Response(JSON.stringify(response), {
    status: 200,
    headers: { 'Content-Type': 'application/json;charset=utf-8', 'x-request-id': requestId || '' }
  }));
});
{%- endif -%}
