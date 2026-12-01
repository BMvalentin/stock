import type { MetadataRoute } from "next";
import { obtenerMarcaComercio } from "@/servicios/configuracion/obtenerMarcaComercio";

export const dynamic = "force-dynamic";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { nombre, faviconUrl } = await obtenerMarcaComercio();

  return {
    id: "/",
    name: nombre,
    short_name: nombre,
    lang: "es",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#18181b",
    icons: [
      { src: faviconUrl ?? "/iconos/stock-192.png", sizes: "192x192", type: "image/png" },
      { src: "/iconos/stock-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/iconos/stock-adaptable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
