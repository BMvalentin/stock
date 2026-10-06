import { NextResponse } from "next/server";
import {
  Auth0Client,
  filterDefaultIdTokenClaims,
} from "@auth0/nextjs-auth0/server";
import { resolverUsuarioLocal } from "@/lib/autenticacion/resolverUsuarioLocal";

// Cliente Auth0 del servidor. Auth0 gestiona el login y las credenciales; la
// aplicación solo resuelve la identidad local para autorizar.
//
// `beforeSessionSaved` agrega `rol` y `usuarioId` a la sesión de la aplicación.
// Esos campos quedan en la cookie de sesión que emite este servidor: NO son
// custom claims del ID token de Auth0. Un claim real del ID token solo lo puede
// emitir un Action de Auth0. La autorización real sigue leyendo `User.rol` de
// la base en cada request (`requerirSesion`), por lo que este espejo es solo
// informativo y no otorga permisos.
export const auth0 = new Auth0Client({
  signInReturnToPath: "/admin",
  async beforeSessionSaved(sesion) {
    const usuario = await resolverUsuarioLocal(
      sesion.user.sub,
      sesion.user.email,
    );

    return {
      ...sesion,
      user: {
        ...filterDefaultIdTokenClaims(sesion.user),
        ...(usuario ? { rol: usuario.rol, usuarioId: usuario.id } : {}),
      },
    };
  },
  async onCallback(error, contexto) {
    const base =
      contexto.appBaseUrl ??
      process.env.APP_BASE_URL ??
      "http://localhost:3000";

    if (error) {
      return NextResponse.redirect(new URL("/login?error=auth0", base));
    }

    // Solo se aceptan rutas relativas para evitar open redirects.
    const destino =
      contexto.returnTo && contexto.returnTo.startsWith("/")
        ? contexto.returnTo
        : "/admin";

    return NextResponse.redirect(new URL(destino, base));
  },
});
