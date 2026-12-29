// Network-only PWA worker. Never cache client, payment, document or authenticated data.
self.addEventListener('fetch', event => {
  const request = event.request;
  const root = new URL(self.registration.scope);
  const url = new URL(request.url);
  if (request.method !== 'GET' || request.mode !== 'navigate' ||
      url.origin !== root.origin || (url.pathname !== root.pathname && url.pathname !== root.pathname + 'index.html')) return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>kxm offline</title><main style="max-width:32rem;margin:3rem auto;padding:1rem;font-family:system-ui;color:#373f2a"><h1>kxm is offline</h1><p>Reconnect and reload. Bookings and payments require a connection.</p><a href="./">Try again</a></main></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
