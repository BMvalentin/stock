import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma/cliente";

const leerNombreEnCache = unstable_cache(
  async () => {
    const configuracion = await prisma.configuracionGeneral.findFirst({
      select: { nombreComercio: true },
      orderBy: { createdAt: "asc" },
    });

    return configuracion?.nombreComercio.trim() || null;
  },
  ["nombre-publico-comercio"],
  { tags: ["configuracion"], revalidate: 300 },
);

export async function obtenerNombreComercio(): Promise<string | null> {
  try {
    return await leerNombreEnCache();
  } catch {
    return null;
  }
}
