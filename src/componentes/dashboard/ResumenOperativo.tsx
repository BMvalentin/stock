import Link from "next/link";
import type { ResumenDashboard } from "@/servicios/dashboard/obtenerResumenDashboard";
import { formatearMoneda } from "@/lib/utilidades/formatearMoneda";
import { cn } from "@/lib/utilidades/cn";

export function ResumenOperativo({
  resumen,
  moneda,
  locale,
}: {
  resumen: ResumenDashboard;
  moneda: string;
  locale: string;
}) {
  const formatoNumero = new Intl.NumberFormat(locale);
  const indicadores = [
    {
      etiqueta: "Vendido este mes",
      valor: formatearMoneda(resumen.totalVendidoPeriodo, moneda, locale),
    },
    {
      etiqueta: "Pedidos del mes",
      valor: formatoNumero.format(resumen.pedidosPeriodo),
      enlace: "/admin/pedidos",
    },
    {
      etiqueta: "Pedidos abiertos",
      valor: formatoNumero.format(resumen.pedidosPendientes),
      enlace: "/admin/pedidos",
    },
    {
      etiqueta: "Productos activos",
      valor: formatoNumero.format(resumen.productosActivos),
      enlace: "/admin/productos?estado=ACTIVOS",
    },
    {
      etiqueta: "Stock bajo",
      valor: formatoNumero.format(resumen.productosStockBajo),
      enlace: "/admin/stock?stock=BAJO",
      tono: resumen.productosStockBajo > 0 ? "text-amber-800" : undefined,
    },
    {
      etiqueta: "Sin stock",
      valor: formatoNumero.format(resumen.productosSinStock),
      enlace: "/admin/stock?stock=SIN_STOCK",
      tono: resumen.productosSinStock > 0 ? "text-red-800" : undefined,
    },
  ];

  return (
    <section aria-labelledby="titulo-resumen-operativo" className="rounded-xl bg-[#edf2eb] p-4 sm:p-5">
      <h2 id="titulo-resumen-operativo" className="text-sm font-semibold text-[#284832]">
        Resumen del negocio
      </h2>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 xl:grid-cols-[minmax(0,1.5fr)_repeat(5,minmax(0,1fr))]">
        {indicadores.map(({ etiqueta, valor, enlace, tono }) => (
          <div key={etiqueta} className="min-w-0">
            <dt className="text-sm leading-snug text-zinc-700">
              {enlace ? (
                <Link
                  href={enlace}
                  className="rounded-sm underline decoration-[#667f6b] underline-offset-[3px] hover:text-[#284832] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#284832]"
                >
                  {etiqueta}
                </Link>
              ) : etiqueta}
            </dt>
            <dd className={cn(
              "mt-1 text-xl font-semibold tracking-tight tabular-nums [overflow-wrap:anywhere]",
              tono ?? "text-zinc-900",
            )}>
              {valor}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
