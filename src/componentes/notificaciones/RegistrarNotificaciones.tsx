"use client";

import { useEffect } from "react";
import { registrarServicioNotificaciones } from "@/lib/notificaciones/registrarServicioNotificaciones";

export function RegistrarNotificaciones() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      void registrarServicioNotificaciones().catch(() => {
        // Los controles de notificaciones muestran el error al abrirse.
      });
    }
  }, []);

  return null;
}
