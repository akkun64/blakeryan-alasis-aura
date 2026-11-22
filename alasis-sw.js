const CACHE_NAME = "alasis-shell-v1";
const APP_ASSETS = [
  "/app.html",
  "/vendor/lucide.min.js",
  "/vendor/background/p5.min.js",
  "/css/base.css?v=8",
  "/css/layout.css?v=6",
  "/css/components.css?v=3",
  "/css/views.css?v=2",
  "/css/responsive.css?v=2",
  "/css/page-frame.css?v=1",
  "/img/icon.svg",
  "/js/settings.js?v=15",
  "/js/stealth.js?v=6",
  "/js/app-shell.js?v=12",
  "/js/icons.js?v=8",
  "/js/extensions.js?v=1",
  "/js/engine.js?v=10",
  "/js/alternate-launch.js?v=3",
  "/js/tabs.js?v=10",
  "/js/media-controls.js?v=2",
  "/js/ui.js?v=22",
  "/js/main.js?v=11",
  "/js/background.js?v=9"
];

async function notifyClients(message) {
  const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  for (const client of clients) client.postMessage(message);
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    let completed = 0;
    await Promise.all(APP_ASSETS.map(async (asset) => {
      try {
        const response = await fetch(asset, { cache: "reload" });
        if (response.ok && response.type === "basic") {
          await cache.put(asset, response.clone());
        }
      } catch {}
      completed += 1;
      await notifyClients({
        type: "ALASIS_SINGLEFILE_PROGRESS",
        completed,
        total: APP_ASSETS.length,
        percent: Math.round((completed / APP_ASSETS.length) * 100)
      });
    }));
    await notifyClients({ type: "ALASIS_SINGLEFILE_CACHE_READY", total: APP_ASSETS.length });
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("alasis-shell-") && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/auth/")) return;

  const isAsset = /\.(?:css|js|mjs|svg|png|jpe?g|webp|gif|woff2?|ttf|ico)$/i.test(url.pathname);
  if (!isAsset && url.pathname !== "/app.html") return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) {
      fetch(request).then((response) => {
        if (response.ok && response.type === "basic") cache.put(request, response.clone());
      }).catch(() => {});
      return cached;
    }
    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") await cache.put(request, response.clone());
      return response;
    } catch (error) {
      if (request.mode === "navigate") {
        const fallback = await cache.match("/app.html");
        if (fallback) return fallback;
      }
      throw error;
    }
  })());
});


self.addEventListener("push", (event) => {
  event.waitUntil((async () => {
    let data = {};
    try { data = event.data ? event.data.json() : {}; } catch {
      data = { body: event.data?.text?.() || "You have a new Alasis chat notification." };
    }
    await self.registration.showNotification(String(data.title || "Alasis Chat").slice(0, 80), {
      body: String(data.body || "You have a new message.").slice(0, 180),
      icon: data.icon || "/img/icon.svg",
      badge: "/img/icon.svg",
      tag: data.tag || "alasis-chat",
      renotify: true,
      data: { url: data.url || "/app.html" }
    });
  })());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const target = new URL(event.notification.data?.url || "/app.html", self.location.origin).href;
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if ("focus" in client) {
        await client.focus();
        if ("navigate" in client && client.url !== target) await client.navigate(target);
        return;
      }
    }
    await self.clients.openWindow(target);
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "ALASIS_CLEAR_CACHE") {
    event.waitUntil(caches.delete(CACHE_NAME));
  }
});
