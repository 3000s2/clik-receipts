// CLIK Receipts: 화면 파일만 보관한다 (인터넷이 없어도 열려서 찍을 수 있게). 영수증·GE 자료는 절대 보관하지 않음.
// 화면 파일은 항상 인터넷에서 먼저 받고, 안 될 때만 보관본 → 새로 올리면 바로 바뀐다
const CACHE = "clik-receipts-2.3.0";
const FILES = ["./", "./index.html", "./app.js", "./app.css", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("clik-receipts-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = e.request.url.split(/[?#]/)[0];
  if (e.request.method !== "GET" || !FILES.some(f => new URL(f, location.href).href === u)) return;   // 위 화면 파일이 아니면 건드리지 않음
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
