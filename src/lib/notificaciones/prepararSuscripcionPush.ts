export function prepararSuscripcionPush(
  registro: ServiceWorkerRegistration,
  suscripcion: PushSubscription | null,
  clavePublica: string,
) {
  const base64 = clavePublica.replace(/-/g, "+").replace(/_/g, "/").padEnd(88, "=");
  const clave = Uint8Array.from(atob(base64), (caracter) => caracter.charCodeAt(0));
  const claveActual = suscripcion?.options.applicationServerKey;
  const bytes = claveActual && new Uint8Array(claveActual);
  const vigente = !bytes || (bytes.length === clave.length &&
    clave.every((byte, indice) => byte === bytes[indice])) ? suscripcion : null;

  return {
    vigente,
    async activar() {
      if (vigente) return vigente;
      if (suscripcion) await suscripcion.unsubscribe();

      // Para pedir permiso, subscribe debe comenzar dentro del gesto del usuario.
      return registro.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: clave,
      });
    },
  };
}
