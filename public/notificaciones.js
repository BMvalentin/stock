self.addEventListener("push", (evento) => {
  evento.waitUntil(mostrarNotificacion(evento));
});

async function mostrarNotificacion(evento) {
  let contenido;

  try {
    contenido = evento.data?.json();
  } catch {
    contenido = null;
  }

  await self.registration.showNotification(
    typeof contenido?.titulo === "string" ? contenido.titulo : "Forrajeria Mendez",
    {
      body: typeof contenido?.mensaje === "string" ? contenido.mensaje : "Tenés un nuevo aviso.",
      icon: "/iconos/stock-192.png",
    },
  );
}

self.addEventListener("notificationclick", (evento) => {
  evento.notification.close();
  evento.waitUntil(abrirAplicacion());
});

async function abrirAplicacion() {
  const ruta = new URL("/aplicacion-movil", self.location.origin).href;
  const ventanas = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  const ventana = ventanas.find((cliente) => cliente.url === ruta);

  if (ventana) return ventana.focus();
  return self.clients.openWindow(ruta);
}
