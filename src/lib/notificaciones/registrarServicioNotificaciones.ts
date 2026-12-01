let registro: Promise<ServiceWorkerRegistration> | undefined;

export function registrarServicioNotificaciones() {
  registro ??= navigator.serviceWorker
    .register("/notificaciones.js", { updateViaCache: "none" })
    .catch((error: unknown) => {
      registro = undefined;
      throw error;
    });

  return registro;
}
