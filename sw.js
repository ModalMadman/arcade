// The whole arcade is one package. A new version is downloaded completely, then replaces the old one, so all the games update together.
// EDITION {"n": 20}
importScripts('who.js');
const VERSION = '2026-12-28.5043';
const FILES = ["./", "2048.html", "app-icon-180.png", "app-icon-192.png", "app-icon-512.png", "app.webmanifest", "blockfall.html", "bridge.html", "cards.css", "cards.js", "chacun-son-coin.html", "cinq-lettres.html", "crapette.html", "cribbage.html", "dame-de-pique.html", "dix-par-dix.html", "freecell.html", "icon.png", "index.html", "jigsaw.html", "kit.css", "kit.js", "mahjong.html", "manifest.webmanifest", "minesweeper.html", "mot-a-mot.html", "mots-caches.html", "mots-croises.html", "mots.bin", "nonograms.html", "nord.css", "pic-balloons.jpg", "pic-garden.jpg", "pic-harbour.jpg", "pic-quilt.jpg", "pic-shelf.jpg", "pic-village.jpg", "rules.js", "solitaire.html", "sudoku.html", "who.js", "yum.html"];
self.addEventListener('install', e => e.waitUntil(caches.open(WHO.cache + VERSION).then(c => c.addAll([...new Set(FILES.concat(WHO.files || []))].map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(WHO.cache) && k !== WHO.cache + VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(WHO.cache + VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request)));
});
