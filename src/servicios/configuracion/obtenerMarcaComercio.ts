import { cache } from "react";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma/cliente";
import { MARCA_PREDETERMINADA, type MarcaComercio } from "@/constantes/marca";

const leerMarcaEnCache = unstable_cache(
  async (): Promise<MarcaComercio> => {
    const configuracion = await prisma.configuracionGeneral.findFirst({
      select: { nombreComercio: true, logoVersion: true, faviconVersion: true },
      orderBy: { createdAt: "asc" },
    });

    if (!configuracion) return MARCA_PREDETERMINADA;

    return {
      nombre: configuracion.nombreComercio.trim() || MARCA_PREDETERMINADA.nombre,
      logoUrl: configuracion.logoVersion ? `/marca/logo/${configuracion.logoVersion}` : null,
      faviconUrl: configuracion.faviconVersion ? `/marca/favicon/${configuracion.faviconVersion}` : null,
    };
  },
  ["marca-publica-comercio"],
  { tags: ["configuracion"], revalidate: 300 },
);

export const obtenerMarcaComercio = cache(async (): Promise<MarcaComercio> => {
  try {
    return await leerMarcaEnCache();
  } catch {
    return MARCA_PREDETERMINADA;
  }
});
