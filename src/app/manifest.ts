import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Gestión de Stock",
    short_name: "Stock",
    lang: "es",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#18181b",
    icons: [
      { src: "/iconos/stock-192.png", sizes: "192x192", type: "image/png" },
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
