import { prisma } from "@/lib/prisma/cliente";

export async function obtenerImagenMarca(tipo: "logo" | "favicon", version: string) {
  if (tipo === "logo") {
    const configuracion = await prisma.configuracionGeneral.findFirst({
      where: { logoVersion: version },
      select: { logo: true },
    });
    return configuracion?.logo ?? null;
  }

  const configuracion = await prisma.configuracionGeneral.findFirst({
    where: { faviconVersion: version },
    select: { favicon: true },
  });
  return configuracion?.favicon ?? null;
}
