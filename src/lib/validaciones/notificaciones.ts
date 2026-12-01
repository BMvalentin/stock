import { z } from "zod";

function esProveedorPush(url: URL): boolean {
  const { hostname, pathname } = url;

  if (hostname === "fcm.googleapis.com") return pathname.startsWith("/fcm/send/");
  if (hostname === "updates.push.services.mozilla.com") {
    return /^\/(?:wpush|push)\/v[12]\/.+/.test(pathname);
  }
  if (hostname.endsWith(".push.apple.com")) return pathname.length > 1;

  return hostname.endsWith(".notify.windows.com");
}

const endpoint = z.string().max(2048).refine((valor) => {
  if (!URL.canParse(valor)) return false;

  const url = new URL(valor);

  // Solo se permite enviar a proveedores de Web Push conocidos y por HTTPS.
  return url.href === valor && url.protocol === "https:" &&
    !url.username && !url.password && !url.port && !url.hash && esProveedorPush(url);
}, "El servicio de notificaciones de este navegador no es compatible.");

export const esquemaGestionarNotificaciones = z.discriminatedUnion("operacion", [
  z.object({ operacion: z.literal("consultar"), endpoint }),
  z.object({ operacion: z.literal("desactivar"), endpoint }),
  z.object({ operacion: z.literal("probar"), endpoint }),
  z.object({
    operacion: z.literal("activar"),
    endpoint,
    claves: z.object({
      p256dh: z.string().regex(/^B[A-Za-z0-9_-]{86}$/),
      auth: z.string().regex(/^[A-Za-z0-9_-]{22}$/),
    }),
  }),
]);

export type GestionNotificaciones = z.infer<typeof esquemaGestionarNotificaciones>;
