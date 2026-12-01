import { redirect } from "next/navigation";
import { auth0 } from "@/lib/autenticacion/auth0";
import { FormularioLogin } from "@/componentes/autenticacion/FormularioLogin";
import { AvisoInicialNotificaciones } from "@/componentes/notificaciones/AvisoInicialNotificaciones";

export const metadata = { title: "Iniciar sesión" };

export default async function PaginaLogin() {
  const sesion = await auth0.getSession();

  if (sesion?.user) {
    redirect("/admin");
  }

  const googleHabilitado = process.env.AUTH0_GOOGLE_HABILITADO === "true";

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 p-6">
      <AvisoInicialNotificaciones />
      <div className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
        <header className="mb-6 space-y-1 text-center">
          <h1 className="text-xl font-semibold text-zinc-900">
            Gestión de Stock
          </h1>
          <p className="text-sm text-zinc-500">
            Accedé con tu correo o con Google
          </p>
        </header>

        <div className="flex justify-center">
          <FormularioLogin googleHabilitado={googleHabilitado} />
        </div>
      </div>
    </main>
  );
}
