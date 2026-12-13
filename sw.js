// Offline support. Pages, scripts and styles: try the network first so
// visitors always get the newest version, and fall back to the saved copy
// when offline. Images: use the saved copy first (they rarely change).
// When you add or rename a file, add it to FILES and bump VERSION.
const VERSION = 'solar-v2';
const FILES = [
    './', 'index.html', 'worksheet.html', 'manifest.json',
    'css/bootstrap.min.css', 'css/style.css',
    'js/bootstrap.bundle.min.js', 'js/i18n.js', 'js/i18n-learn.js', 'js/facts.js',
    'js/script.js', 'js/gravity-well.js', 'js/learn.js', 'js/learn2.js', 'js/worksheet.js',
    'data/webappbackgroundimage.png',
    'images/mercury.png', 'images/venus.png', 'images/earth.png', 'images/mars.png',
    'images/jupita.png', 'images/saturn.png', 'images/uranus.png', 'images/neptune.png',
    'images/pluto.png', 'images/icon-192.png', 'images/icon-512.png', 'images/qr.png'
];

self.addEventListener('install', event => {
    event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
    event.waitUntil(caches.keys()
        .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
    const isImage = req.destination === 'image';

    if (isImage) {
        event.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
            const copy = res.clone();
            caches.open(VERSION).then(c => c.put(req, copy));
            return res;
        })));
        return;
    }
    event.respondWith(fetch(req).then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(req, copy));
        return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
});
