import { createECDH } from "node:crypto";
import { z } from "zod";

const esquemaConfiguracion = z.object({
  publicKey: z.string().regex(/^[A-Za-z0-9_-]{87}$/),
  privateKey: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  subject: z.string().startsWith("mailto:").refine((valor) =>
    z.email().safeParse(valor.slice("mailto:".length)).success,
  ),
});

export function obtenerConfiguracionPush() {
  const configuracion = esquemaConfiguracion.safeParse({
    publicKey: process.env.VAPID_PUBLIC_KEY,
    privateKey: process.env.VAPID_PRIVATE_KEY,
    subject: process.env.VAPID_SUBJECT,
  });

  if (!configuracion.success) return null;

  try {
    const curva = createECDH("prime256v1");
    curva.setPrivateKey(Buffer.from(configuracion.data.privateKey, "base64url"));
    return curva.getPublicKey("base64url") === configuracion.data.publicKey
      ? configuracion.data
      : null;
  } catch {
    return null;
  }
}
