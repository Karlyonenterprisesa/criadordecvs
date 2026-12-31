const CACHE = "adivision-tech-v70";
const PRE = [
  "./", "index.html", "manifest.json",
  "icon-192.png", "icon-512.png", "icon-80.png", "apple-touch-icon.png", "favicon-32.png",
  "v2.css", "v2.js", "img/banner-800.webp", "img/banner-1600.webp", "img/fundador.webp",
  "site.css", "extras.css", "brand.css",
  "site.js", "pwa.js", "extras.js", "app.js", "apoiar.js",
  "dicas-de-carreira", "sobre", "apoiar", "contactos", "privacidade", "termos", "cookies",
  "carta-de-apresentacao", "erros-no-curriculo", "preparar-entrevista", "curriculo-sem-experiencia", "procurar-emprego", "email-de-candidatura"
];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(PRE.map(u => c.add(u).catch(() => {})))));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const r = e.request;
  const url = new URL(r.url);
  if (r.method !== "GET" || url.origin !== location.origin) return;
  if (/^\/api(\/|$)/.test(url.pathname)) return;

  // respostas redirecionadas não podem ser servidas a uma navegação
  const guardar = res => {
    if (res && res.ok && !res.redirected) {
      const copia = res.clone();
      caches.open(CACHE).then(c => c.put(r, copia));
    }
    return res;
  };

  if (r.mode === "navigate") {
    e.respondWith(
      fetch(r).then(guardar).catch(() =>
        caches.match(r, { ignoreSearch: true })
          .then(m => m || caches.match("./") || caches.match("index.html"))
      )
    );
    return;
  }

  // ficheiros: devolve a cópia guardada e actualiza em segundo plano
  e.respondWith(
    caches.match(r).then(m => {
      const rede = fetch(r).then(guardar).catch(() => m || caches.match(r, { ignoreSearch: true }));
      return m || rede;
    })
  );
});
