import { z } from "zod";
import { obtenerImagenMarca } from "@/servicios/configuracion/obtenerImagenMarca";

const esquemaRutaImagenMarca = z.object({
  tipo: z.enum(["logo", "favicon"]),
  version: z.hash("sha256"),
});

export async function GET(_solicitud: Request, { params }: RouteContext<"/marca/[tipo]/[version]">) {
  const resultado = esquemaRutaImagenMarca.safeParse(await params);
  if (!resultado.success) return new Response(null, { status: 404 });

  const imagen = await obtenerImagenMarca(resultado.data.tipo, resultado.data.version);
  if (!imagen) return new Response(null, { status: 404 });

  return new Response(imagen, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
