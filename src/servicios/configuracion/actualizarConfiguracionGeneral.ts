import { prisma } from "@/lib/prisma/cliente";
import { registrarAuditoria } from "@/servicios/auditoria/registrarAuditoria";
import { ACCIONES_AUDITORIA } from "@/constantes/accionesAuditoria";
import { obtenerConfiguracionGeneral } from "@/servicios/configuracion/obtenerConfiguracionGeneral";
import type { ImagenMarcaProcesada } from "@/servicios/configuracion/procesarImagenMarca";

export type DatosConfiguracionGeneral = {
  nombreComercio: string;
  moneda: string;
  locale: string;
  logo: ImagenMarcaProcesada | null | undefined;
  favicon: ImagenMarcaProcesada | null | undefined;
};

export async function actualizarConfiguracionGeneral(
  datos: DatosConfiguracionGeneral,
  usuarioId: string,
): Promise<void> {
  const configuracion = await obtenerConfiguracionGeneral();
  const { logo, favicon, ...datosGenerales } = datos;

  await prisma.$transaction(async (tx) => {
    await tx.configuracionGeneral.update({
      where: { id: configuracion.id },
      select: { id: true },
      data: {
        ...datosGenerales,
        ...(logo !== undefined && { logo: logo?.contenido ?? null, logoVersion: logo?.version ?? null }),
        ...(favicon !== undefined && {
          favicon: favicon?.contenido ?? null,
          faviconVersion: favicon?.version ?? null,
        }),
      },
    });

    await registrarAuditoria(
      {
        usuarioId,
        accion: ACCIONES_AUDITORIA.CONFIGURACION_ACTUALIZADA,
        entidad: "ConfiguracionGeneral",
        entidadId: configuracion.id,
        datos: {
          ...datosGenerales,
          ...(logo !== undefined && { logoVersion: logo?.version ?? null }),
          ...(favicon !== undefined && { faviconVersion: favicon?.version ?? null }),
        },
      },
      tx,
    );
  });
}
