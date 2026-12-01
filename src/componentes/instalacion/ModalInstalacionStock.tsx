"use client";

import { useContext } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { InstruccionesInstalacionStock } from "@/componentes/instalacion/InstruccionesInstalacionStock";
import { Boton } from "@/componentes/ui/Boton";
import { estilosBoton } from "@/componentes/ui/estilosBoton";
import { Modal } from "@/componentes/ui/Modal";
import { ContextoInstalacionStock } from "@/lib/instalacion/ContextoInstalacionStock";

export function ModalInstalacionStock({
  abierto,
  alCerrar,
}: {
  abierto: boolean;
  alCerrar: () => void;
}) {
  const instalacion = useContext(ContextoInstalacionStock);

  return (
    <Modal ancho="sm" abierto={abierto} alCerrar={alCerrar} titulo="Instalar Stock">
      <div className="space-y-5">
        <div className="text-sm leading-relaxed text-zinc-600">
          {instalacion?.instalada ? (
            <p role="status">Stock ya está instalado en este dispositivo.</p>
          ) : instalacion?.disponible || instalacion?.instalando ? (
            <p>Instalá Stock para abrir el panel desde el ícono de la aplicación.</p>
          ) : (
            <InstruccionesInstalacionStock />
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {!instalacion?.instalada && (instalacion?.disponible || instalacion?.instalando) && (
            <Boton onClick={instalacion.instalar} cargando={instalacion.instalando}>
              {!instalacion.instalando && <Download className="size-4" aria-hidden="true" />}
              {instalacion.instalando ? "Confirmá en el navegador" : "Instalar aplicación"}
            </Boton>
          )}
          <Link href="/aplicacion-movil" className={estilosBoton("secundario")} onClick={alCerrar}>
            Configurar notificaciones
          </Link>
        </div>
      </div>
    </Modal>
  );
}
