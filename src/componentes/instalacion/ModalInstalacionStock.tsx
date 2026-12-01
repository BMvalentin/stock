"use client";

import { useContext, useState } from "react";
import { InstruccionesInstalacionStock } from "@/componentes/instalacion/InstruccionesInstalacionStock";
import { Boton } from "@/componentes/ui/Boton";
import { Modal } from "@/componentes/ui/Modal";
import { ContextoInstalacionStock } from "@/lib/instalacion/ContextoInstalacionStock";

export function ModalInstalacionStock({
  abierto,
  alCerrar,
}: {
  abierto: boolean;
  alCerrar: () => void;
}) {
  return (
    <Modal ancho="sm" abierto={abierto} alCerrar={alCerrar} titulo="Instalar Stock">
      <ContenidoInstalacion alCerrar={alCerrar} />
    </Modal>
  );
}

function ContenidoInstalacion({ alCerrar }: { alCerrar: () => void }) {
  const instalacion = useContext(ContextoInstalacionStock);
  const [plataformaManual, setPlataformaManual] = useState<"iphone" | "android" | "todas" | null>(null);

  async function instalar() {
    if (instalacion?.disponible && await instalacion.instalar()) {
      alCerrar();
      return;
    }

    const esAppleMovil = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const esAndroid = /Android/.test(navigator.userAgent);
    setPlataformaManual(esAppleMovil ? "iphone" : esAndroid ? "android" : "todas");
  }

  if (instalacion?.instalada) {
    return <p role="status" className="text-sm text-zinc-600">Stock ya está instalado en este dispositivo.</p>;
  }

  if (plataformaManual && !instalacion?.disponible) {
    return <InstruccionesInstalacionStock plataforma={plataformaManual === "todas" ? undefined : plataformaManual} />;
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-zinc-600">Agregá Stock a la pantalla de inicio de este dispositivo.</p>
      <Boton onClick={instalar} cargando={instalacion?.instalando}>
        Instalar
      </Boton>
    </div>
  );
}
