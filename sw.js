// Offline cache so the game works like an installed app.
const CACHE = 'hero-v6';
const FILES = ['./','index.html','game.js','art.js','hero.js','data.js','levels.js','manifest.json','icon-192.png','icon-512.png','bg_desouk.jpg','bg_burullus.jpg','bg_fuwwah.jpg','bg_baltim.jpg','bg_city.jpg','a_birds.ogg','a_water.ogg','a_traffic.ogg','a_crowd.ogg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });
