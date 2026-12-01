import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth0 } from "@/lib/autenticacion/auth0";
import { leerParametro } from "@/lib/utilidades/parametros";
import { FormularioLogin } from "@/componentes/autenticacion/FormularioLogin";
import { NombreComercioIngreso } from "@/componentes/autenticacion/NombreComercioIngreso";
import { AvisoInicialNotificaciones } from "@/componentes/notificaciones/AvisoInicialNotificaciones";
import { Alerta } from "@/componentes/ui/Alerta";
import { SimboloComercio } from "@/componentes/ui/SimboloComercio";

export const metadata = { title: "Iniciar sesión" };

const tituloAlternativo = "Gestión de Stock";

export default async function PaginaLogin({ searchParams }: PageProps<"/login">) {
  const sesion = await auth0.getSession();

  if (sesion?.user) {
    redirect("/admin");
  }

  const googleHabilitado = process.env.AUTH0_GOOGLE_HABILITADO === "true";
  const mostrarError = leerParametro((await searchParams).error) === "auth0";

  return (
    <main className="flex min-h-dvh min-w-0 flex-1 items-center justify-center bg-zinc-50 px-4 py-8 font-sans text-zinc-950 sm:px-6">
      <AvisoInicialNotificaciones />
      <div className="w-full max-w-sm space-y-6 rounded-xl border border-zinc-200/80 bg-white p-6 sm:p-8">
        <header className="flex flex-col items-center text-center">
          <SimboloComercio />
          <h1 className="mt-4 max-w-full text-2xl font-semibold tracking-tight text-pretty [overflow-wrap:anywhere]">
            <Suspense fallback={tituloAlternativo}>
              <NombreComercioIngreso alternativo={tituloAlternativo} />
            </Suspense>
          </h1>
          <p className="mt-1.5 text-sm text-zinc-600">Administración de stock y pedidos</p>
        </header>

        {mostrarError ? (
          <Alerta tono="error">No pudimos iniciar sesión. Volvé a intentarlo.</Alerta>
        ) : null}

        <FormularioLogin googleHabilitado={googleHabilitado} />
      </div>
    </main>
  );
}
