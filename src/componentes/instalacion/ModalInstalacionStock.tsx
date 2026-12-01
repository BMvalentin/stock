"use client";

import { useContext } from "react";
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
  const instalacion = useContext(ContextoInstalacionStock);
  if (!instalacion) return null;
  const { disponible, instalando, instalar: solicitarInstalacion } = instalacion;

  async function instalar() {
    await solicitarInstalacion();
    alCerrar();
  }

  return (
    <Modal
      abierto={abierto && (disponible || instalando)}
      alCerrar={alCerrar}
      ancho="sm"
      titulo="Instalar Stock"
    >
      <Boton onClick={instalar} cargando={instalando}>
        Instalar
      </Boton>
    </Modal>
  );
}
