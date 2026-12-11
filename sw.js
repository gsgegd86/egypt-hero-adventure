// Offline: the whole game is precached on install, so it opens and plays with no connection.
// Bump VERSION whenever files change: the old cache is dropped on activate.
const VERSION = 'hero-alex-matrouh-2026-12-11';
const CACHE = 'hero-' + VERSION;
const ASSETS = [
  './', 'index.html', 'game.js', 'art.js', 'hero.js', 'data.js', 'levels.js', 'manifest.json',
  'icon-192.png', 'icon-512.png',
  'bg_fuwwah.jpg', 'bg_desouk.jpg', 'bg_baltim.jpg', 'bg_city.jpg', 'bg_burullus.jpg',
  'bg_tanta.jpg', 'bg_samannoud.jpg', 'bg_kafrzayat.jpg', 'bg_mahalla.jpg', 'bg_nile.jpg', 'bg_mansoura.jpg', 'bg_talkha.jpg', 'bg_mitghamr.jpg', 'bg_belqas.jpg', 'bg_nilemansoura.jpg', 'bg_damietta.jpg', 'bg_raselbar.jpg', 'bg_faraskour.jpg', 'bg_kafrsaad.jpg', 'bg_niledamietta.jpg', 'bg_zagazig.jpg', 'bg_bilbeis.jpg', 'bg_ramadan10.jpg', 'bg_sanelagar.jpg', 'bg_sharqiaroad.jpg', 'bg_banha.jpg', 'bg_shubra.jpg', 'bg_khanka.jpg', 'bg_qanater.jpg', 'bg_nileqalyubia.jpg', 'bg_shebin.jpg', 'bg_sadat.jpg', 'bg_village.jpg', 'bg_canal.jpg', 'bg_nilemenoufia.jpg',
  'bg_damanhour.jpg', 'bg_dawar.jpg', 'bg_rashid.jpg', 'bg_natrun.jpg', 'bg_idku.jpg',
  'bg_alex_raml.jpg', 'bg_alex_qaitbay.jpg', 'bg_alex_library.jpg', 'bg_alex_montazah.jpg', 'bg_alex_corniche.jpg',
  'bg_matrouh_city.jpg', 'bg_matrouh_agiba.jpg', 'bg_matrouh_sidi.jpg', 'bg_matrouh_siwa.jpg', 'bg_matrouh_desert.jpg',
  'a_birds.ogg', 'a_water.ogg', 'a_traffic.ogg', 'a_crowd.ogg'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // cache:'reload' bypasses the HTTP cache so a new version really downloads
    await c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const cached = (await caches.match('index.html')) || (await caches.match('./'));
      if (cached) return cached;
      try { return await fetch(req); } catch (err) { return new Response('offline', { status: 503, headers: { 'Content-Type': 'text/plain' } }); }
    })());
    return;
  }
  e.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    try { return await fetch(req); } catch (err) { return new Response('', { status: 504 }); }
  })());
});

self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
