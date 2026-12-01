"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  ContextoInstalacionStock,
  type SolicitudInstalacion,
} from "@/lib/instalacion/ContextoInstalacionStock";

const MODO_APLICACION = "(display-mode: standalone)";

function suscribirModoAplicacion(alCambiar: () => void) {
  const consulta = window.matchMedia(MODO_APLICACION);
  consulta.addEventListener("change", alCambiar);
  return () => consulta.removeEventListener("change", alCambiar);
}

function esModoAplicacion() {
  return window.matchMedia(MODO_APLICACION).matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

export function ProveedorInstalacionStock({ children }: { children: ReactNode }) {
  const [solicitud, setSolicitud] = useState<SolicitudInstalacion | null>(null);
  const [instalando, setInstalando] = useState(false);
  const [confirmada, setConfirmada] = useState(false);
  const modoAplicacion = useSyncExternalStore(suscribirModoAplicacion, esModoAplicacion, () => false);

  useEffect(() => {
    function guardarSolicitud(evento: Event) {
      evento.preventDefault();
      setSolicitud(evento as SolicitudInstalacion);
    }

    function confirmarInstalacion() {
      setConfirmada(true);
      setSolicitud(null);
    }

    window.addEventListener("beforeinstallprompt", guardarSolicitud);
    window.addEventListener("appinstalled", confirmarInstalacion);
    return () => {
      window.removeEventListener("beforeinstallprompt", guardarSolicitud);
      window.removeEventListener("appinstalled", confirmarInstalacion);
    };
  }, []);

  async function instalar() {
    if (!solicitud || instalando) return false;

    setInstalando(true);
    setSolicitud(null);

    try {
      await solicitud.prompt();
      const { outcome } = await solicitud.userChoice;
      if (outcome === "accepted") setConfirmada(true);
      return outcome === "accepted";
    } catch {
      return false;
    } finally {
      setInstalando(false);
    }
  }

  return (
    <ContextoInstalacionStock.Provider value={{
      disponible: solicitud !== null,
      instalada: confirmada || modoAplicacion,
      instalando,
      modoAplicacion,
      instalar,
    }}>
      {children}
    </ContextoInstalacionStock.Provider>
  );
}
