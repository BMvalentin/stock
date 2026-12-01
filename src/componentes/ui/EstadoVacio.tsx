import type { ReactNode } from "react";
import { PackageOpen } from "lucide-react";
import { cn } from "@/lib/utilidades/cn";

export function EstadoVacio({
  titulo,
  descripcion,
  accion,
  icono,
  compacto = false,
}: {
  titulo: string;
  descripcion?: string;
  accion?: ReactNode;
  icono?: ReactNode;
  compacto?: boolean;
}) {
  return (
    <div className={cn(
      "flex gap-3",
      compacto
        ? "items-start py-3"
        : "flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-white px-6 py-12 text-center",
    )}>
      <div aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
        {icono ?? <PackageOpen className="h-5 w-5" strokeWidth={1.75} />}
      </div>
      <div className={cn("space-y-1", compacto && "min-w-0 flex-1")}>
        <p className="text-sm font-medium text-zinc-900">{titulo}</p>
        {descripcion ? (
          <p className="mx-auto max-w-sm text-sm text-zinc-600">
            {descripcion}
          </p>
        ) : null}
      </div>
      {accion ? <div className="mt-1">{accion}</div> : null}
    </div>
  );
}
