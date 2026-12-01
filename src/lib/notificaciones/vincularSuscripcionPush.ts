import { accionGestionarNotificaciones } from "@/acciones/notificaciones/accionGestionarNotificaciones";

export function vincularSuscripcionPush(suscripcion: PushSubscription) {
  return accionGestionarNotificaciones({
    operacion: "activar",
    endpoint: suscripcion.endpoint,
    claves: suscripcion.toJSON().keys,
  });
}
