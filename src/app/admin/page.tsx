import Link from "next/link";
import { Plus } from "lucide-react";
import { requerirAdmin } from "@/lib/seguridad/requerirAdmin";
import { obtenerConfiguracionGeneral } from "@/servicios/configuracion/obtenerConfiguracionGeneral";
import { obtenerResumenDashboard } from "@/servicios/dashboard/obtenerResumenDashboard";
import { obtenerProductosCriticos } from "@/servicios/dashboard/obtenerProductosCriticos";
import { obtenerPedidosRecientes } from "@/servicios/dashboard/obtenerPedidosRecientes";
import { obtenerMovimientosRecientes } from "@/servicios/dashboard/obtenerMovimientosRecientes";
import { obtenerVentasPorDia } from "@/servicios/dashboard/obtenerVentasPorDia";
import { GraficoVentas } from "@/componentes/dashboard/GraficoVentas";
import { ListaStockCritico } from "@/componentes/dashboard/ListaStockCritico";
import { ListaPedidosRecientes } from "@/componentes/dashboard/ListaPedidosRecientes";
import { ListaMovimientosRecientes } from "@/componentes/dashboard/ListaMovimientosRecientes";
import { ResumenOperativo } from "@/componentes/dashboard/ResumenOperativo";
import { SeccionInicioAdmin } from "@/componentes/dashboard/SeccionInicioAdmin";
import { SimboloComercio } from "@/componentes/ui/SimboloComercio";
import { obtenerMarcaComercio } from "@/servicios/configuracion/obtenerMarcaComercio";

export const metadata = { title: "Inicio de administración" };

export default async function PaginaInicioAdmin() {
  await requerirAdmin();

  const [configuracion, resumen, criticos, pedidos, movimientos, ventas, marca] =
    await Promise.all([
      obtenerConfiguracionGeneral(),
      obtenerResumenDashboard(),
      obtenerProductosCriticos(),
      obtenerPedidosRecientes(),
      obtenerMovimientosRecientes(),
      obtenerVentasPorDia(),
      obtenerMarcaComercio(),
    ]);

  const { nombreComercio, moneda, locale } = configuracion;

  return (
    <div className="space-y-5 font-sans [--barra-ventas:#396345]">
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-2 sm:py-3">
        <div className="flex min-w-0 flex-1 basis-56 items-center gap-3 sm:gap-4">
          <SimboloComercio logoUrl={marca.logoUrl} />
          <div className="min-w-0">
            <h1 className="font-semibold tracking-tight text-zinc-950 [overflow-wrap:anywhere] text-2xl sm:text-[2rem]">
              {nombreComercio}
            </h1>
            <p className="mt-0.5 text-sm text-zinc-600">Administración de stock y pedidos</p>
          </div>
        </div>
        <Link
          href="/admin/pedidos/nuevo"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#284832] px-4 text-sm font-medium text-white hover:bg-[#1f3928] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#284832]"
        >
          <Plus aria-hidden="true" className="size-4" />
          Nuevo pedido
        </Link>
      </header>

      <ResumenOperativo resumen={resumen} moneda={moneda} locale={locale} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <SeccionInicioAdmin titulo="Stock para reponer" enlace="/admin/stock" textoEnlace="Ver stock">
          <ListaStockCritico productos={criticos} />
        </SeccionInicioAdmin>
        <SeccionInicioAdmin
          titulo="Ventas por día"
          descripcion="Últimos 14 días · Pedidos no cancelados"
          enlace="/admin/reportes"
          textoEnlace="Ver reportes"
        >
          <GraficoVentas datos={ventas} moneda={moneda} locale={locale} />
        </SeccionInicioAdmin>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <SeccionInicioAdmin titulo="Pedidos recientes" enlace="/admin/pedidos" textoEnlace="Ver pedidos">
          <ListaPedidosRecientes pedidos={pedidos} moneda={moneda} locale={locale} />
        </SeccionInicioAdmin>
        <SeccionInicioAdmin titulo="Movimientos de stock" enlace="/admin/movimientos" textoEnlace="Ver movimientos">
          <ListaMovimientosRecientes movimientos={movimientos} locale={locale} />
        </SeccionInicioAdmin>
      </div>
    </div>
  );
}
