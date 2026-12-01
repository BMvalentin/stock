import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requerirSesion } from "@/lib/seguridad/requerirSesion";
import { obtenerConfiguracionPush } from "@/lib/notificaciones/obtenerConfiguracionPush";
import { ControlesNotificaciones } from "@/componentes/notificaciones/ControlesNotificaciones";

export const metadata: Metadata = { title: "Aplicación móvil" };

export default async function PaginaAplicacionMovil() {
  const usuario = await requerirSesion();
  const clavePublica = obtenerConfiguracionPush()?.publicKey;

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-8 text-zinc-900 sm:py-12">
      <div className="mx-auto max-w-xl space-y-6">
        <Link
          href={usuario.rol === "ADMIN" ? "/admin" : "/empleado"}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-950"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Volver al panel
        </Link>

        <h1 className="text-2xl font-semibold tracking-tight">Aplicación móvil</h1>

        <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-5">
          <h2 className="font-semibold">Instalar en el celular</h2>
          <p className="text-sm text-zinc-600">
            <strong className="font-medium text-zinc-900">Android</strong>
            {" · "}En Chrome, abrí el menú y elegí «Instalar aplicación» o «Agregar a la pantalla principal».
          </p>
          <p className="text-sm text-zinc-600">
            <strong className="font-medium text-zinc-900">iPhone</strong>
            {" · "}En Safari, tocá Compartir y elegí «Agregar a inicio». Después, abrí Stock desde su ícono.
          </p>
        </section>

        <ControlesNotificaciones clavePublica={clavePublica} />
      </div>
    </main>
  );
}
