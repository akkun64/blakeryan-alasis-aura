importScripts("/sj/corridor/corridor.js", "/sj/controller/controller.sw.js");

self.addEventListener("fetch", (event) => {
  if (self.$corridorController?.shouldRoute(event)) {
    event.respondWith((async () => {
      const response = await self.$corridorController.route(event);
      const contentType = response.headers.get("content-type") || "";

      if (!contentType.toLowerCase().includes("text/html")) return response;

      const headers = new Headers(response.headers);
      headers.set("Cross-Origin-Embedder-Policy", "credentialless");

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    })());
  }
});
