const CACHE = 'dokumenti-v3';
const URLS = ['/', '/index.html', '/viza.pdf', '/manifest.json', '/icon-192.png', '/icon-512.png', '/LiberationSans-Regular.ttf', '/LiberationSans-Bold.ttf'];
const CDN = ['cdn.jsdelivr.net', 'unpkg.com', 'cdnjs.cloudflare.com'];

self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(URLS.map((u) => c.add(u)))));
    self.skipWaiting();
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    );
    self.clients.claim();
});

self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return;
    const url = new URL(e.request.url);
    const nas = url.origin === self.location.origin;
    // Supabase (podaci i slike pasoša) se nikad ne kešira
    if (!nas && !CDN.includes(url.hostname)) return;

    const saMreze = () => fetch(e.request).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
    });

    // Naši fajlovi: prvo mreža, da se nova verzija vidi odmah; keš samo kad nema interneta
    if (nas) e.respondWith(saMreze().catch(() => caches.match(e.request)));
    else e.respondWith(caches.match(e.request).then((c) => c || saMreze()));
});
