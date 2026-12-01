"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requerirAdmin } from "@/lib/seguridad/requerirAdmin";
import { esquemaConfiguracionGeneral } from "@/lib/validaciones/configuracion";
import { actualizarConfiguracionGeneral } from "@/servicios/configuracion/actualizarConfiguracionGeneral";
import { procesarImagenMarca } from "@/servicios/configuracion/procesarImagenMarca";
import { ErrorNegocio } from "@/lib/errores/ErrorNegocio";
import type { EstadoFormulario } from "@/tipos/formulario";

export async function accionActualizarConfiguracionGeneral(
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const resultado = esquemaConfiguracionGeneral.safeParse({
    nombreComercio: formData.get("nombreComercio"),
    moneda: formData.get("moneda"),
    locale: formData.get("locale"),
    logo: formData.get("logo"),
    favicon: formData.get("favicon"),
    quitarLogo: formData.get("quitarLogo"),
    quitarFavicon: formData.get("quitarFavicon"),
  });

  if (!resultado.success) {
    return { error: "Revisá los campos de configuración.", errores: z.flattenError(resultado.error).fieldErrors };
  }

  const usuario = await requerirAdmin();
  const { logo, favicon, quitarLogo, quitarFavicon, ...datosGenerales } = resultado.data;
  const [nuevoLogo, nuevoFavicon] = await Promise.allSettled([
    logo ? procesarImagenMarca(logo, "logo") : quitarLogo ? null : undefined,
    favicon ? procesarImagenMarca(favicon, "favicon") : quitarFavicon ? null : undefined,
  ]);

  if (nuevoLogo.status === "rejected" || nuevoFavicon.status === "rejected") {
    const mensaje = "No pudimos leer la imagen. Probá con otro archivo.";
    return {
      errores: {
        ...(nuevoLogo.status === "rejected" && { logo: [mensaje] }),
        ...(nuevoFavicon.status === "rejected" && { favicon: [mensaje] }),
      },
    };
  }

  try {
    await actualizarConfiguracionGeneral({
      ...datosGenerales,
      logo: nuevoLogo.value,
      favicon: nuevoFavicon.value,
    }, usuario.id);
  } catch (error) {
    if (error instanceof ErrorNegocio) return { error: error.message };
    throw error;
  }

  revalidateTag("configuracion", { expire: 0 });
  revalidatePath("/", "layout");
  return { exito: true, mensaje: "Configuración general actualizada." };
}
