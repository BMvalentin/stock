"use server";

import { requerirSesion } from "@/lib/seguridad/requerirSesion";
import { esquemaGestionarNotificaciones } from "@/lib/validaciones/notificaciones";
import { gestionarNotificaciones } from "@/servicios/notificaciones/gestionarNotificaciones";
import type { ResultadoNotificaciones } from "@/tipos/notificaciones";

export async function accionGestionarNotificaciones(
  entrada: unknown,
): Promise<ResultadoNotificaciones> {
  const datos = esquemaGestionarNotificaciones.safeParse(entrada);
  if (!datos.success) {
    return { estado: "error", mensaje: datos.error.issues[0].message };
  }

  const usuario = await requerirSesion();
  return gestionarNotificaciones(datos.data, usuario.id);
}
