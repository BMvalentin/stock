import { prisma } from "@/lib/prisma/cliente";
import type { Rol } from "@/generated/prisma/enums";

export type UsuarioLocal = {
  id: string;
  nombre: string | null;
  email: string;
  rol: Rol;
};

const seleccion = {
  id: true,
  name: true,
  email: true,
  rol: true,
  activo: true,
  auth0Id: true,
} as const;

// Resuelve el `User` local a partir de la identidad de Auth0 (`sub`) y, como
// respaldo, por correo. En el primer login vincula `auth0Id` para no depender
// del correo. Devuelve null si no existe o está inactivo: la autorización se
// decide siempre con el estado actual de la base de datos.
export async function resolverUsuarioLocal(
  auth0Id: string | undefined,
  email: string | undefined,
): Promise<UsuarioLocal | null> {
  const correo = email?.trim().toLowerCase();

  let usuario = auth0Id
    ? await prisma.user.findUnique({ where: { auth0Id }, select: seleccion })
    : null;

  if (!usuario && correo) {
    usuario = await prisma.user.findUnique({
      where: { email: correo },
      select: seleccion,
    });
  }

  if (!usuario || !usuario.activo) {
    return null;
  }

  if (auth0Id && usuario.auth0Id !== auth0Id) {
    try {
      await prisma.user.update({
        where: { id: usuario.id },
        data: { auth0Id },
      });
    } catch {
      // Otro request pudo vincular la cuenta en paralelo: se ignora el choque
      // de índice único y la próxima lectura encontrará el vínculo.
    }
  }

  return {
    id: usuario.id,
    nombre: usuario.name,
    email: usuario.email,
    rol: usuario.rol,
  };
}
