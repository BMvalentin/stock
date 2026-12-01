"use client";

import { useContext, useEffect, useState } from "react";
import { accionGestionarNotificaciones } from "@/acciones/notificaciones/accionGestionarNotificaciones";
import { Boton } from "@/componentes/ui/Boton";
import { Modal } from "@/componentes/ui/Modal";
import { ContextoInstalacionStock } from "@/lib/instalacion/ContextoInstalacionStock";
import { prepararSuscripcionPush } from "@/lib/notificaciones/prepararSuscripcionPush";
import { registrarServicioNotificaciones } from "@/lib/notificaciones/registrarServicioNotificaciones";
import { vincularSuscripcionPush } from "@/lib/notificaciones/vincularSuscripcionPush";

const CLAVE_AVISO = "stock:aviso-inicial-notificaciones";
const ERROR_ACTIVACION = "No pudimos activar las notificaciones. Volvé a intentar.";
type Decision = "omitido" | "pendiente" | "activado";
type SuscripcionPreparada = ReturnType<typeof prepararSuscripcionPush>;

function leerDecision(): Decision | null {
  try {
    const valor = localStorage.getItem(CLAVE_AVISO);
    return valor === "omitido" || valor === "pendiente" || valor === "activado" ? valor : null;
  } catch {
    return null;
  }
}

function guardarDecision(decision: Decision) {
  try {
    localStorage.setItem(CLAVE_AVISO, decision);
  } catch {
    // El diálogo se cierra en esta sesión aunque el almacenamiento esté bloqueado.
  }
}

export function ModalInicioNotificaciones({
  clavePublica,
  autenticado,
}: {
  clavePublica: string;
  autenticado: boolean;
}) {
  const modoAplicacion = useContext(ContextoInstalacionStock)?.modoAplicacion === true;
  const [suscripcion, setSuscripcion] = useState<SuscripcionPreparada | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    if (!modoAplicacion || !("serviceWorker" in navigator) ||
      !("PushManager" in window) || !("Notification" in window)) return;

    const decision = leerDecision();
    if (decision === "omitido" || decision === "activado" || Notification.permission === "denied") return;

    let desmontado = false;

    async function prepararAviso() {
      await registrarServicioNotificaciones();
      const registro = await navigator.serviceWorker.ready;
      const actual = await registro.pushManager.getSubscription();
      if (desmontado) return;

      const preparada = prepararSuscripcionPush(registro, actual, clavePublica);
      if (preparada.vigente && decision === "pendiente" && !autenticado) return;

      if (preparada.vigente && autenticado) {
        try {
          const resultado = decision === "pendiente"
            ? await vincularSuscripcionPush(preparada.vigente)
            : await accionGestionarNotificaciones({
                operacion: "consultar",
                endpoint: preparada.vigente.endpoint,
              });
          if (desmontado) return;

          if (resultado.estado === "activo") {
            guardarDecision("activado");
            return;
          }
          if (resultado.estado === "error") setMensaje(resultado.mensaje);
        } catch {
          if (desmontado) return;
          setMensaje(ERROR_ACTIVACION);
        }
      }
      setSuscripcion(preparada);
    }

    void prepararAviso().catch(() => {
      // Si el navegador no prepara el servicio, el aviso puede volver a intentarse al reabrir.
    });
    return () => {
      desmontado = true;
    };
  }, [autenticado, clavePublica, modoAplicacion]);

  function omitir() {
    if (ocupado) return;
    guardarDecision("omitido");
    setSuscripcion(null);
  }

  async function activar() {
    if (!suscripcion || ocupado) return;

    setOcupado(true);
    setMensaje("");
    try {
      const nueva = await suscripcion.activar();
      setSuscripcion({ vigente: nueva, activar: () => Promise.resolve(nueva) });
      guardarDecision("pendiente");
      if (autenticado) {
        const resultado = await vincularSuscripcionPush(nueva);
        if (resultado.estado !== "activo") {
          setMensaje(resultado.estado === "error" ? resultado.mensaje : ERROR_ACTIVACION);
          return;
        }
        guardarDecision("activado");
      }
      setSuscripcion(null);
    } catch (error) {
      if (Notification.permission === "denied" ||
        (error instanceof DOMException && error.name === "NotAllowedError")) {
        guardarDecision("omitido");
        setSuscripcion(null);
      } else {
        setMensaje(ERROR_ACTIVACION);
      }
    } finally {
      setOcupado(false);
    }
  }

  return (
    <Modal
      abierto={modoAplicacion && suscripcion !== null}
      alCerrar={omitir}
      ancho="sm"
      titulo="¿Activar las notificaciones?"
      descripcion="Recibí avisos de Stock aunque la app esté cerrada."
    >
      <div className="flex flex-wrap justify-end gap-2">
        <Boton variante="secundario" disabled={ocupado} onClick={omitir}>Ahora no</Boton>
        <Boton cargando={ocupado} onClick={activar}>Activar</Boton>
      </div>
      {mensaje && <p role="status" className="mt-3 text-sm text-red-700">{mensaje}</p>}
    </Modal>
  );
}
