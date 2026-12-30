// La versión web ya no existe: quita la copia sin conexión que quedara en el navegador. Las partidas guardadas no se tocan.
addEventListener("install", () => skipWaiting());
addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await registration.unregister();
  for (const c of await clients.matchAll({ type: "window" })) c.navigate("/vergel/");
})()));
