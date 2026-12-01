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
  const maximo = Math.max(...datos.map((dato) => dato.total), 1);
  const hayVentas = datos.some((dato) => dato.total > 0);
  const etiquetas = datos.length <= 7
    ? datos
    : Array.from({ length: 7 }, (_, indice) => datos[Math.round(indice * (datos.length - 1) / 6)]);

  return (
    <div className="space-y-3">
      <div className={cn("flex h-40 items-end", datos.length > 31 ? "gap-px" : "gap-1")}>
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
                  "w-full rounded-t transition-colors",
                  dato.total > 0 ? "bg-zinc-800" : "bg-zinc-200",
                )}
                style={{ height: `${dato.total > 0 ? Math.max(altura, 3) : 1.5}%` }}
              />
            </div>
          );
        })}
      </div>

      {etiquetas.length > 0 && (
        <div className="flex justify-between gap-1 text-[10px] text-zinc-600">
          {etiquetas.map((dato) => <span key={dato.fecha}>{dato.etiqueta}</span>)}
        </div>
      )}

      {!hayVentas ? (
        <p className="text-center text-xs text-zinc-400">
          Sin ventas registradas en el período.
        </p>
      ) : null}
    </div>
  );
}
