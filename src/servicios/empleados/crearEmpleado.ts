import { prisma } from "@/lib/prisma/cliente";
import { ErrorNegocio } from "@/lib/errores/ErrorNegocio";
import { registrarAuditoria } from "@/servicios/auditoria/registrarAuditoria";
import { ACCIONES_AUDITORIA } from "@/constantes/accionesAuditoria";
import type { Rol } from "@/generated/prisma/enums";

export type DatosEmpleado = {
  nombre: string;
  email: string;
  rol: Rol;
};

export async function crearEmpleado(
  datos: DatosEmpleado,
  usuarioId: string,
): Promise<{ id: string }> {
  const email = datos.email.trim().toLowerCase();

  const existente = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existente) {
    throw new ErrorNegocio("Ya existe un usuario con ese correo.");
  }

  return prisma.$transaction(async (tx) => {
    const empleado = await tx.user.create({
      data: {
        name: datos.nombre,
        email,
        rol: datos.rol,
        activo: true,
        empleado: { create: {} },
      },
    });

    await registrarAuditoria(
      {
        usuarioId,
        accion: ACCIONES_AUDITORIA.EMPLEADO_CREADO,
        entidad: "User",
        entidadId: empleado.id,
        datos: { email, rol: datos.rol },
      },
      tx,
    );

    return { id: empleado.id };
  });
}
