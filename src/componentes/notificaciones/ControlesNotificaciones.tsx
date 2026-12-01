"use client";

import { useEffect, useState } from "react";
import { accionGestionarNotificaciones } from "@/acciones/notificaciones/accionGestionarNotificaciones";
import { registrarServicioNotificaciones } from "@/lib/notificaciones/registrarServicioNotificaciones";
import { prepararSuscripcionPush } from "@/lib/notificaciones/prepararSuscripcionPush";
import { vincularSuscripcionPush } from "@/lib/notificaciones/vincularSuscripcionPush";

type Dispositivo = {
  registro: ServiceWorkerRegistration;
  suscripcion: PushSubscription | null;
  activo: boolean;
};

const CLASE_BOTON = "inline-flex min-h-11 items-center justify-center rounded-md px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50";

export function ControlesNotificaciones({ clavePublica }: { clavePublica?: string }) {
  const [dispositivo, setDispositivo] = useState<Dispositivo | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    let desmontado = false;

    async function consultarDispositivo() {
      if (!clavePublica) return;

      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
        if (!desmontado) {
          setMensaje("Las notificaciones requieren un navegador compatible. En iPhone, abrí la app instalada en iOS 16.4 o posterior.");
        }
        return;
      }

      try {
        await registrarServicioNotificaciones();
        const registro = await navigator.serviceWorker.ready;
        const suscripcion = await registro.pushManager.getSubscription();
        const { vigente } = prepararSuscripcionPush(registro, suscripcion, clavePublica);
        const resultado = vigente
          ? await accionGestionarNotificaciones({
              operacion: "consultar",
              endpoint: vigente.endpoint,
            })
          : null;

        if (desmontado) return;

        setDispositivo({ registro, suscripcion, activo: resultado?.estado === "activo" });
        if (resultado?.estado === "error") setMensaje(resultado.mensaje);
      } catch {
        if (!desmontado) {
          setMensaje("No pudimos consultar las notificaciones. Recargá la página para intentar nuevamente.");
        }
      }
    }

    void consultarDispositivo();
    return () => {
      desmontado = true;
    };
  }, [clavePublica]);

  async function gestionar(operacion: "activar" | "desactivar" | "probar") {
    if (!dispositivo || !clavePublica || ocupado) return;

    setOcupado(true);
    setMensaje("");

    const { registro, suscripcion } = dispositivo;

    try {
      if (operacion === "activar") {
        const nuevaSuscripcion = await prepararSuscripcionPush(registro, suscripcion, clavePublica).activar();
        setDispositivo({ registro, suscripcion: nuevaSuscripcion, activo: false });

        const resultado = await vincularSuscripcionPush(nuevaSuscripcion);
        if (resultado.estado === "error") {
          setMensaje(resultado.mensaje);
        } else {
          setDispositivo({ registro, suscripcion: nuevaSuscripcion, activo: true });
          setMensaje("Notificaciones activadas en este dispositivo.");
        }
      } else if (suscripcion) {
        const resultado = await accionGestionarNotificaciones({
          operacion,
          endpoint: suscripcion.endpoint,
        });

        if (resultado.estado === "error") {
          setMensaje(resultado.mensaje);
        } else if (resultado.estado === "enviado") {
          setMensaje("El servicio de notificaciones aceptó el aviso de prueba.");
        } else {
          setDispositivo({ registro, suscripcion, activo: false });
          if (operacion === "desactivar" || resultado.estado === "vencido") {
            await suscripcion.unsubscribe();
            setDispositivo({ registro, suscripcion: null, activo: false });
          }
          setMensaje(operacion === "desactivar"
            ? "Notificaciones desactivadas en este dispositivo."
            : "Volvé a activar las notificaciones para enviar una prueba.");
        }
      }
    } catch {
      setMensaje(Notification.permission === "denied"
        ? "El permiso está bloqueado. Habilitalo en los ajustes del navegador o del dispositivo."
        : "No pudimos completar la operación. Volvé a intentar.");
    } finally {
      setOcupado(false);
    }
  }

  return (
    <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-5">
      <h2 className="font-semibold">Este dispositivo</h2>
      <p className="text-sm text-zinc-600">
        Activá los avisos y enviá una prueba a este dispositivo.
      </p>

      {dispositivo && (
        <div className="flex flex-wrap gap-2">
          {dispositivo.activo ? (
            <>
              <button
                type="button"
                disabled={ocupado}
                className={`${CLASE_BOTON} bg-zinc-900 text-white hover:bg-zinc-700`}
                onClick={() => void gestionar("probar")}
              >
                Enviar prueba
              </button>
              <button
                type="button"
                disabled={ocupado}
                className={`${CLASE_BOTON} border border-zinc-200 text-zinc-700 hover:bg-zinc-50`}
                onClick={() => void gestionar("desactivar")}
              >
                Desactivar
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={ocupado}
              className={`${CLASE_BOTON} bg-zinc-900 text-white hover:bg-zinc-700`}
              onClick={() => void gestionar("activar")}
            >
              Activar notificaciones
            </button>
          )}
        </div>
      )}

      <p role="status" className="text-sm text-zinc-600 empty:hidden">
        {!clavePublica
          ? "El envío de notificaciones todavía no está configurado."
          : ocupado
            ? "Procesando…"
            : mensaje || (!dispositivo ? "Comprobando compatibilidad…" : "")}
      </p>
    </section>
  );
}
