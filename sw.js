// Service worker mínimo: permite instalar la app y abrirla sin conexión.
// Las marcas igual necesitan internet (la hora la pone el servidor).
const CACHE = "horarios-v46";
const ARCHIVOS = ["./", "index.html", "estilos.css", "app.js", "config.js", "manifest.webmanifest", "tema.js", "casa.png", "logo-claro.png", "logo-oscuro.png", "icono-192.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // Primero internet (así cada actualización se ve apenas se abre la app) y, si no hay
  // conexión o tarda más de 4 segundos, lo guardado en el celular.
  e.respondWith(caches.open(CACHE).then((c) => {
    const deRed = fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; });
    const guardado = () => c.match(e.request, { ignoreSearch: true });
    const espera = new Promise((ok) => setTimeout(ok, 4000)).then(guardado);
    return Promise.race([deRed.catch(guardado), espera.then((g) => g || deRed)])
      .then((r) => r || deRed);
  }));
});
