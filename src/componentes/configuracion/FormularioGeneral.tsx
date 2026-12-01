"use client";

import { useActionState } from "react";
import { accionActualizarConfiguracionGeneral } from "@/acciones/configuracion/accionActualizarConfiguracionGeneral";
import {
  ESTADO_FORMULARIO_INICIAL,
  type EstadoFormulario,
} from "@/tipos/formulario";
import { CampoTexto } from "@/componentes/ui/CampoTexto";
import { Boton } from "@/componentes/ui/Boton";
import { Alerta } from "@/componentes/ui/Alerta";
import { CampoImagenMarca } from "@/componentes/configuracion/CampoImagenMarca";
import type { MarcaComercio } from "@/constantes/marca";

export function FormularioGeneral({
  configuracion,
  marca,
}: {
  configuracion: { nombreComercio: string; moneda: string; locale: string };
  marca: MarcaComercio;
}) {
  const [estado, enviar, pendiente] = useActionState<EstadoFormulario, FormData>(
    accionActualizarConfiguracionGeneral,
    ESTADO_FORMULARIO_INICIAL,
  );

  return (
    <form action={enviar} className="space-y-4">
      {estado.exito ? (
        <Alerta tono="exito">{estado.mensaje ?? "Cambios guardados."}</Alerta>
      ) : null}
      {estado.error ? <Alerta tono="error">{estado.error}</Alerta> : null}

      <fieldset className="min-w-0 space-y-4">
        <legend className="mb-3 text-sm font-semibold text-zinc-900">Identidad del sitio</legend>
        <CampoTexto
          etiqueta="Nombre del comercio"
          name="nombreComercio"
          defaultValue={configuracion.nombreComercio}
          requerido
          error={estado.errores?.nombreComercio?.[0]}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <CampoImagenMarca tipo="logo" url={marca.logoUrl} error={estado.errores?.logo?.[0]} />
          <CampoImagenMarca tipo="favicon" url={marca.faviconUrl} error={estado.errores?.favicon?.[0]} />
        </div>
      </fieldset>

      <fieldset className="min-w-0">
        <legend className="mb-3 text-sm font-semibold text-zinc-900">Formato regional</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <CampoTexto
            etiqueta="Moneda"
            name="moneda"
            defaultValue={configuracion.moneda}
            ayuda="Código ISO, por ejemplo ARS."
            requerido
            error={estado.errores?.moneda?.[0]}
          />
          <CampoTexto
            etiqueta="Idioma y región"
            name="locale"
            defaultValue={configuracion.locale}
            ayuda="Formato regional, por ejemplo es-AR."
            requerido
            error={estado.errores?.locale?.[0]}
          />
        </div>
      </fieldset>

      <div className="flex justify-end">
        <Boton type="submit" cargando={pendiente}>
          Guardar cambios
        </Boton>
      </div>
    </form>
  );
}
