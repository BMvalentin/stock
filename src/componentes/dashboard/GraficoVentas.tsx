import type { VentaPorDia } from "@/servicios/dashboard/obtenerVentasPorDia";
import { formatearMoneda } from "@/lib/utilidades/formatearMoneda";
import { cn } from "@/lib/utilidades/cn";

export function GraficoVentas({
  datos,
  moneda,
  locale,
}: {
  datos: VentaPorDia[];
  moneda: string;
  locale: string;
}) {
  const hayVentas = datos.some((dato) => dato.total > 0);

  if (!hayVentas) {
    return (
      <p className="flex min-h-40 items-center justify-center rounded-lg bg-zinc-50 p-4 text-center text-sm text-zinc-600">
        Sin ventas registradas en el período.
      </p>
    );
  }

  const maximo = Math.max(...datos.map((dato) => dato.total), 1);
  const etiquetas = datos.length <= 7
    ? datos
    : Array.from({ length: 7 }, (_, indice) => datos[Math.round(indice * (datos.length - 1) / 6)]);

  return (
    <div className="space-y-3">
      <ul className="sr-only" aria-label="Totales por día">
        {datos.map((dato) => (
          <li key={dato.fecha}>
            {dato.etiqueta} · {formatearMoneda(dato.total, moneda, locale)}
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className={cn("flex h-40 items-end", datos.length > 31 ? "gap-px" : "gap-1.5")}>
        {datos.map((dato) => {
          const altura = (dato.total / maximo) * 100;

          return (
            <div
              key={dato.fecha}
              className="flex h-full min-w-0 flex-1 items-end"
              title={`${dato.etiqueta}: ${formatearMoneda(dato.total, moneda, locale)}`}
            >
              <div
                className={cn(
                  "w-full rounded-t",
                  dato.total > 0
                    ? "bg-[var(--barra-ventas,var(--color-zinc-800))]"
                    : "bg-zinc-200",
                )}
                style={{ height: `${dato.total > 0 ? Math.max(altura, 3) : 1.5}%` }}
              />
            </div>
          );
        })}
      </div>

      <div aria-hidden="true" className="flex justify-between gap-1 text-xs tabular-nums text-zinc-600">
        {etiquetas.map((dato) => <span key={dato.fecha}>{dato.etiqueta}</span>)}
      </div>
    </div>
  );
}
