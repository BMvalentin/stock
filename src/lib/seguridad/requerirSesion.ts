import { cache } from "react";
import { redirect } from "next/navigation";
import { auth0 } from "@/lib/autenticacion/auth0";
import { resolverUsuarioLocal } from "@/lib/autenticacion/resolverUsuarioLocal";
import type { Rol } from "@/generated/prisma/enums";

export type UsuarioSesion = {
  id: string;
  nombre: string | null;
  email: string;
  rol: Rol;
};

// Autorización de servidor: valida la sesión de Auth0 y vuelve a leer el
// usuario desde la base para reflejar cambios de rol o desactivaciones
// inmediatas (Auth0 autentica; la aplicación autoriza). `cache` deduplica la
// lectura cuando el layout y la página la invocan en la misma request.
export const requerirSesion = cache(async (): Promise<UsuarioSesion> => {
  const sesion = await auth0.getSession();

  if (!sesion?.user?.sub) {
    redirect("/login");
  }

  const usuario = await resolverUsuarioLocal(
    sesion.user.sub,
    sesion.user.email,
  );

  if (!usuario) {
    // Sesión de Auth0 válida pero sin usuario local activo: se cierra sesión
    // para no dejar una sesión utilizable sin autorización.
    redirect("/auth/logout?returnTo=/login");
  }

  return usuario;
});
