import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requerirSesion } from "@/lib/seguridad/requerirSesion";
import { obtenerConfiguracionPush } from "@/lib/notificaciones/obtenerConfiguracionPush";
import { ControlesNotificaciones } from "@/componentes/notificaciones/ControlesNotificaciones";
import { PiePanel } from "@/componentes/panel/PiePanel";
import { obtenerMarcaComercio } from "@/servicios/configuracion/obtenerMarcaComercio";

export const metadata: Metadata = { title: "Notificaciones" };

export default async function PaginaAplicacionMovil() {
  const usuario = await requerirSesion();
  const marca = await obtenerMarcaComercio();
  const clavePublica = obtenerConfiguracionPush()?.publicKey;

  return (
    <div className="flex min-h-dvh flex-col bg-zinc-50 text-zinc-900">
      <main className="mx-auto w-full max-w-xl flex-1 space-y-6 px-4 py-8 sm:px-5 sm:py-12">
        <Link
          href={usuario.rol === "ADMIN" ? "/admin" : "/empleado"}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-950"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Volver al panel
        </Link>

        <h1 className="text-2xl font-semibold tracking-tight">Notificaciones</h1>

        <ControlesNotificaciones clavePublica={clavePublica} />
      </main>
      <PiePanel marca={marca} />
    </div>
  );
}
