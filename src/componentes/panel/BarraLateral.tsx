"use client";

import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import {
  GRUPOS_NAVEGACION_ADMIN,
  GRUPOS_NAVEGACION_EMPLEADO,
  type GrupoNavegacion,
} from "@/constantes/navegacion";
import type { Rol } from "@/generated/prisma/enums";
import { ElementoNavegacion } from "@/componentes/panel/ElementoNavegacion";
import { GrupoNavegacion as AcordeonNavegacion } from "@/componentes/panel/GrupoNavegacion";
import { MarcaPanel } from "@/componentes/panel/MarcaPanel";
import { cn } from "@/lib/utilidades/cn";
import type { MarcaComercio } from "@/constantes/marca";

function gruposParaRol(rol: Rol): GrupoNavegacion[] {
  return rol === "ADMIN"
    ? GRUPOS_NAVEGACION_ADMIN
    : GRUPOS_NAVEGACION_EMPLEADO;
}

export function BarraLateral({
  rol,
  marca,
  compacta = false,
  alNavegar,
  alCerrar,
}: {
  rol: Rol;
  marca: MarcaComercio;
  compacta?: boolean;
  alNavegar?: () => void;
  alCerrar?: () => void;
}) {
  const rutaActual = usePathname();
  const grupos = gruposParaRol(rol);

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <div className={cn(
        "flex min-h-14 shrink-0 items-center gap-2 py-2",
        compacta ? "justify-center" : "px-4 sm:px-5",
      )}>
        <MarcaPanel marca={marca} compacta={compacta} />
        {alCerrar && (
          <button
            type="button"
            aria-label="Cerrar menú lateral"
            onClick={alCerrar}
            className="ml-auto grid size-11 shrink-0 place-items-center rounded-md text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900"
          >
            <X className="size-5" aria-hidden="true" strokeWidth={1.75} />
          </button>
        )}
      </div>

      <nav
        aria-label="Menú principal"
        className={cn(
          "min-h-0 flex-1 space-y-0.5 overflow-y-auto overscroll-contain py-2",
          compacta ? "px-1.5" : "px-2 sm:px-3",
        )}
      >
        {grupos.map((grupo, indice) =>
          grupo.titulo && !compacta ? (
            <AcordeonNavegacion
              key={grupo.titulo}
              grupo={grupo}
              rutaActual={rutaActual}
              alNavegar={alNavegar}
            />
          ) : (
            <div key={indice} className="space-y-0.5">
              {grupo.items.map((item) => (
                <ElementoNavegacion
                  key={item.ruta}
                  item={item}
                  rutaActual={rutaActual}
                  compacto={compacta}
                  alNavegar={alNavegar}
                />
              ))}
            </div>
          ),
        )}
      </nav>
    </div>
  );
}
