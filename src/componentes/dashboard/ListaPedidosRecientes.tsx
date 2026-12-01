import Link from "next/link";
import type { PedidoReciente } from "@/servicios/dashboard/obtenerPedidosRecientes";
import { Etiqueta } from "@/componentes/ui/Etiqueta";
import { EstadoVacio } from "@/componentes/ui/EstadoVacio";
import {
  ETIQUETAS_ESTADO_PEDIDO,
  TONOS_ESTADO_PEDIDO,
} from "@/constantes/estadosPedido";
import {
  ETIQUETAS_ESTADO_PAGO,
  TONOS_ESTADO_PAGO,
} from "@/constantes/estadosPago";
import { formatearMoneda } from "@/lib/utilidades/formatearMoneda";
import { formatearFechaHora } from "@/lib/utilidades/formatearFechaHora";

export function ListaPedidosRecientes({
  pedidos,
  moneda,
  locale,
}: {
  pedidos: PedidoReciente[];
  moneda: string;
  locale: string;
}) {
  if (pedidos.length === 0) {
    return (
      <EstadoVacio
        compacto
        titulo="Sin pedidos todavía"
        descripcion="Los pedidos creados aparecerán acá."
      />
    );
  }

  return (
    <ul className="divide-y divide-zinc-100">
      {pedidos.map((pedido) => (
        <li key={pedido.id}>
          <Link
            href={`/admin/pedidos/${pedido.id}`}
            className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-zinc-600"
          >
            <div className="min-w-0 flex-1 basis-24">
              <p className="truncate text-sm font-medium text-zinc-900">
                #{pedido.numero} · {pedido.cliente}
              </p>
              <p className="truncate text-xs text-zinc-500">
                {formatearFechaHora(pedido.createdAt, locale)}
              </p>
            </div>
            <div className="flex max-w-full flex-wrap items-center gap-2">
              <Etiqueta tono={TONOS_ESTADO_PEDIDO[pedido.estado]}>
                <span className="sr-only">Pedido </span>
                {ETIQUETAS_ESTADO_PEDIDO[pedido.estado]}
              </Etiqueta>
              <Etiqueta tono={TONOS_ESTADO_PAGO[pedido.estadoPago]}>
                Pago {ETIQUETAS_ESTADO_PAGO[pedido.estadoPago].toLowerCase()}
              </Etiqueta>
              <span className="text-sm font-medium tabular-nums text-zinc-900">
                {formatearMoneda(pedido.total, moneda, locale)}
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
