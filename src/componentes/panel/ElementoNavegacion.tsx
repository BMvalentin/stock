import Link from "next/link";
import { cn } from "@/lib/utilidades/cn";
import type { ItemNavegacion } from "@/constantes/navegacion";
import { esRutaActiva } from "@/componentes/panel/esRutaActiva";

export function ElementoNavegacion({
  item,
  rutaActual,
  compacto = false,
  alNavegar,
}: {
  item: ItemNavegacion;
  rutaActual: string;
  compacto?: boolean;
  alNavegar?: () => void;
}) {
  const activo = esRutaActiva(rutaActual, item.ruta);
  const Icono = item.icono;

  return (
    <Link
      href={item.ruta}
      onClick={alNavegar}
      aria-current={activo ? "page" : undefined}
      title={compacto ? item.etiqueta : undefined}
      className={cn(
        "flex min-h-9 items-center rounded-md text-sm transition-colors",
        compacto ? "justify-center" : "gap-3 px-2 py-2",
        activo
          ? "bg-zinc-200/70 font-medium text-zinc-950"
          : "text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900",
      )}
    >
      <Icono className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />
      <span className={compacto ? "sr-only" : "min-w-0"}>{item.etiqueta}</span>
    </Link>
  );
}
