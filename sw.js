// Service worker: guarda a app e todas as histórias para ler offline.
// Com internet, vai sempre buscar a versão mais recente (rede primeiro);
// sem internet, usa a cópia guardada. Não é preciso mudar nada aqui
// quando se acrescenta uma história: a lista vem de historias/catalogo.js.
importScripts("historias/catalogo.js");

const CACHE = "biblioteca-v3";
const BASE = [
  "./",
  "index.html",
  "css/style.css",
  "js/art.js",
  "js/app.js",
  "historias/catalogo.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-512-maskable.png"
];
const STORIES = [];
(self.BIBLIOTECA ? self.BIBLIOTECA.historias : []).forEach(h =>
  h.ficheiros.forEach(f => STORIES.push(`historias/${h.id}/${f}`))
);

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(BASE.concat(STORIES).map(a => c.add(a).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Tipos de letra do Google: cache primeiro
  if (url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com")) {
    e.respondWith(
      caches.open(CACHE).then(async c => {
        const hit = await c.match(req);
        if (hit) return hit;
        try {
          const res = await fetch(req);
          c.put(req, res.clone());
          return res;
        } catch {
          return new Response("", { status: 504 });
        }
      })
    );
    return;
  }

  if (url.origin !== location.origin) return;

  // Ficheiros da app e histórias: rede primeiro, cópia guardada se estiver offline
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(async () =>
        (await caches.match(req, { ignoreSearch: true })) ||
        (req.mode === "navigate" ? caches.match("index.html") : Response.error())
      )
  );
});
