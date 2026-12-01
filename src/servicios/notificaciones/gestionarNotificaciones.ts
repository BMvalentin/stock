import { createHash } from "node:crypto";
import { sendNotification, WebPushError } from "web-push";
import { prisma } from "@/lib/prisma/cliente";
import { obtenerConfiguracionPush } from "@/lib/notificaciones/obtenerConfiguracionPush";
import type { GestionNotificaciones } from "@/lib/validaciones/notificaciones";
import type { ResultadoNotificaciones } from "@/tipos/notificaciones";

const ESPERA_ENTRE_PRUEBAS_MS = 15_000;

async function enviarPrueba(
  id: string,
  usuarioId: string,
): Promise<ResultadoNotificaciones> {
  const vapidDetails = obtenerConfiguracionPush();
  if (!vapidDetails) {
    return { estado: "error", mensaje: "El envío de notificaciones aún no está configurado." };
  }

  const suscripcion = await prisma.suscripcionPush.findUnique({
    where: { id, usuarioId },
    select: { endpoint: true, auth: true, p256dh: true },
  });

  if (!suscripcion) return { estado: "inactivo" };

  const ahora = new Date();
  const limite = new Date(ahora.getTime() - ESPERA_ENTRE_PRUEBAS_MS);
  const { count } = await prisma.suscripcionPush.updateMany({
    where: {
      id,
      usuarioId,
      OR: [{ ultimaPruebaEn: null }, { ultimaPruebaEn: { lte: limite } }],
    },
    data: { ultimaPruebaEn: ahora },
  });

  if (count === 0) {
    return { estado: "error", mensaje: "Esperá unos segundos antes de enviar otra prueba." };
  }

  try {
    const { endpoint, p256dh, auth } = suscripcion;
    await sendNotification(
      { endpoint, keys: { p256dh, auth } },
      JSON.stringify({
        titulo: "Forrajeria Mendez",
        mensaje: "¡Las notificaciones funcionan en este dispositivo!",
      }),
      { vapidDetails, TTL: 60, timeout: 8_000 },
    );
    return { estado: "enviado" };
  } catch (error) {
    if (error instanceof WebPushError && [404, 410].includes(error.statusCode)) {
      await prisma.suscripcionPush.deleteMany({
        where: { id, usuarioId, ultimaPruebaEn: ahora },
      });
      return { estado: "vencido" };
    }
    return { estado: "error", mensaje: "No pudimos enviar la prueba. Volvé a intentar." };
  }
}

export async function gestionarNotificaciones(
  datos: GestionNotificaciones,
  usuarioId: string,
): Promise<ResultadoNotificaciones> {
  const id = createHash("sha256").update(datos.endpoint).digest("hex");

  switch (datos.operacion) {
    case "consultar": {
      const suscripcion = await prisma.suscripcionPush.findUnique({
        where: { id, usuarioId },
        select: { id: true },
      });
      return { estado: suscripcion ? "activo" : "inactivo" };
    }
    case "activar": {
      if (!obtenerConfiguracionPush()) {
        return { estado: "error", mensaje: "El envío de notificaciones aún no está configurado." };
      }

      const suscripcion = { usuarioId, endpoint: datos.endpoint, ...datos.claves };
      await prisma.suscripcionPush.upsert({
        where: { id },
        create: { id, ...suscripcion },
        update: suscripcion,
        select: { id: true },
      });
      return { estado: "activo" };
    }
    case "desactivar":
      await prisma.suscripcionPush.deleteMany({ where: { id, usuarioId } });
      return { estado: "inactivo" };
    case "probar":
      return enviarPrueba(id, usuarioId);
  }
}
