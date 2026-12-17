const cacheName = "asif-resume-v2";
const pages = ["/", "/index.html", "/resume.html", "/manifest.json", "/Asif-Shahriar-CV.pdf"];

self.addEventListener("activate", event => {
  event.waitUntil(caches.delete("v1"));
});

self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (!pages.includes(url.pathname) && !url.pathname.startsWith("/assets/")) return;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const response = await fetch(request).catch(() => null);
    if (!response) return await cache.match(request) || Response.error();
    if (response.status === 200) {
      await cache.put(request, response.clone()).catch(console.warn);
    }
    return response;
  })());
});
