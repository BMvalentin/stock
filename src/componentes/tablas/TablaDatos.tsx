import type { ReactNode } from "react";
import { cn } from "@/lib/utilidades/cn";

export type ColumnaTabla = {
  encabezado: string;
  alineacion?: "izq" | "centro" | "der";
  className?: string;
};

export type FilaTabla = {
  id: string;
  celdas: ReactNode[];
  className?: string;
};

const ALINEACION = {
  izq: "text-left",
  centro: "text-center",
  der: "text-right",
} as const;

export function TablaDatos({
  columnas,
  filas,
}: {
  columnas: ColumnaTabla[];
  filas: FilaTabla[];
}) {
  return (
    <div className="tabla-datos w-full min-w-0 rounded-lg border border-zinc-200 bg-white">
      <table role="table" className="w-full border-collapse text-sm">
        <thead role="rowgroup">
          <tr role="row" className="border-b border-zinc-200 bg-zinc-50/60">
            {columnas.map((columna, indice) => (
              <th
                key={indice}
                role="columnheader"
                scope="col"
                aria-label={columna.encabezado ? undefined : "Acciones"}
                className={cn(
                  "px-3 py-3 text-xs font-medium uppercase tracking-wide text-zinc-500",
                  ALINEACION[columna.alineacion ?? "izq"],
                  columna.className,
                )}
              >
                {columna.encabezado}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {filas.map((fila) => (
            <tr
              key={fila.id}
              role="row"
              className={cn(
                "border-b border-zinc-100 transition-colors last:border-0 hover:bg-zinc-50/60",
                fila.className,
              )}
            >
              {fila.celdas.map((celda, indice) => (
                <td
                  key={indice}
                  role="cell"
                  data-sin-etiqueta={columnas[indice]?.encabezado ? undefined : true}
                  className={cn(
                    "align-middle text-zinc-700",
                    ALINEACION[columnas[indice]?.alineacion ?? "izq"],
                  )}
                >
                  {columnas[indice]?.encabezado && (
                    <span aria-hidden="true" className="etiqueta-celda text-xs font-medium leading-5 text-zinc-600">
                      {columnas[indice].encabezado}
                    </span>
                  )}
                  <div className="min-w-0">{celda}</div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
