import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth0 } from "@/lib/autenticacion/auth0";
import { nivelRequeridoParaRuta } from "@/lib/seguridad/nivelRequeridoParaRuta";

// Punto de entrada de Auth0 y gate optimista de navegación para el panel.
//
// `auth0.middleware` monta las rutas /auth/* (login, logout, callback, ...) y
// refresca la sesión. Sobre /admin y /empleado se comprueba la sesión y, si
// falta, se redirige al login antes de renderizar. NO es la frontera de
// seguridad: el rol y la vigencia se validan en el servidor (layouts,
// `requerirAdmin`/`requerirEmpleado` y cada Server Action).
export async function proxy(request: NextRequest) {
  const respuestaAuth = await auth0.middleware(request);

  // Rutas de Auth0: las gestiona el SDK.
  if (request.nextUrl.pathname.startsWith("/auth")) {
    return respuestaAuth;
  }

  const nivel = nivelRequeridoParaRuta(request.nextUrl.pathname);

  if (nivel === "PUBLICO") {
    return respuestaAuth;
  }

  // Las Server Actions llegan como POST con cabecera `next-action`. Redirigir
  // aquí no navega el navegador: se dejan pasar para que el redirect ocurra
  // dentro de la action (vía `requerirSesion`).
  if (request.headers.has("next-action")) {
    return respuestaAuth;
  }

  const sesion = await auth0.getSession(request);

  if (sesion) {
    return respuestaAuth;
  }

  const url = new URL("/login", request.url);
  url.searchParams.set("callbackUrl", request.nextUrl.pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/auth/:path*", "/admin/:path*", "/empleado/:path*"],
};
