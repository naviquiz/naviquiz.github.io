// NaviQuiz : réseau d'abord (mise à jour automatique dès qu'il y a du réseau), cache si hors ligne.
const V = 'naviquiz';
const FICHIERS = ['./', 'index.html', 'manifest.webmanifest', 'multi.js', 'explis.js', 'explis/cotiere.js', 'explis/marees.js', 'explis/meteo.js', 'explis/ripam.js', 'explis/manoeuvre.js', 'explis/securite.js', 'explis/vie.js', 'explis/hauturier.js', 'explis/meca.js', 'explis/entretien.js', 'explis/reglementation.js', 'lib/peerjs.min.js', 'lib/qrcode.js', 'icons/icon-192.png', 'icons/icon-512.png', "data.js","data10.js","data11.js","data2.js","data3.js","data4.js","data5.js","data6.js","data7.js","data8.js","data9.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(rep => {
    if (rep.ok || rep.type === 'opaque') { const copie = rep.clone(); caches.open(V).then(c => c.put(e.request, copie)); }
    return rep;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
