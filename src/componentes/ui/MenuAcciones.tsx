"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { MoreVertical } from "lucide-react";
import { DialogoConfirmacion } from "@/componentes/ui/DialogoConfirmacion";
import { cn } from "@/lib/utilidades/cn";

export type ItemAccion = {
  etiqueta: string;
  icono?: ReactNode;
  href?: string;
  peligro?: boolean;
  accion?: () => void | Promise<void>;
  confirmacion?: {
    titulo: string;
    descripcion: string;
    textoConfirmar?: string;
  };
};

// Menú de acciones contextuales. Se renderiza en un portal con posición fija
// para que no lo recorten los contenedores con scroll (tablas).
export function MenuAcciones({ items }: { items: ItemAccion[] }) {
  const botonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [abierto, setAbierto] = useState(false);
  const [posicion, setPosicion] = useState<CSSProperties>({});
  const [pendiente, setPendiente] = useState<ItemAccion | null>(null);
  const [enviando, iniciarTransicion] = useTransition();

  function alternar() {
    if (abierto) {
      setAbierto(false);
      return;
    }

    const rect = botonRef.current?.getBoundingClientRect();
    if (!rect) return;

    const margen = 8;
    const separacion = 4;
    const anchoVentana = document.documentElement.clientWidth;
    const altoVentana = window.innerHeight;
    const ancho = Math.min(176, anchoVentana - margen * 2);
    const arriba = rect.top - margen - separacion;
    const abajo = altoVentana - rect.bottom - margen - separacion;
    const abreArriba = abajo < items.length * 36 + 8 && arriba > abajo;

    setPosicion({
      width: ancho,
      left: Math.min(Math.max(margen, rect.right - ancho), anchoVentana - ancho - margen),
      maxHeight: Math.max(0, abreArriba ? arriba : abajo),
      ...(abreArriba
        ? { bottom: altoVentana - rect.top + separacion }
        : { top: rect.bottom + separacion }),
    });
    setAbierto(true);
  }

  function ejecutar(item: ItemAccion) {
    if (!item.accion) return;

    iniciarTransicion(async () => {
      await item.accion?.();
      setPendiente(null);
      setAbierto(false);
    });
  }

  useEffect(() => {
    if (!abierto) return;

    function cerrar(evento: Event) {
      if (evento.target instanceof Node && menuRef.current?.contains(evento.target)) return;
      setAbierto(false);
    }

    window.addEventListener("scroll", cerrar, true);
    window.addEventListener("resize", cerrar);
    return () => {
      window.removeEventListener("scroll", cerrar, true);
      window.removeEventListener("resize", cerrar);
    };
  }, [abierto]);

  return (
    <div className="inline-block">
      <button
        ref={botonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={abierto}
        aria-label="Acciones"
        onClick={alternar}
        className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
      >
        <MoreVertical className="h-4 w-4" strokeWidth={1.75} />
      </button>

      {abierto && typeof document !== "undefined"
        ? createPortal(
            <>
              <button
                type="button"
                aria-label="Cerrar acciones"
                className="fixed inset-0 z-40 cursor-default"
                onClick={() => setAbierto(false)}
              />
              <div
                ref={menuRef}
                role="menu"
                style={posicion}
                className="fixed z-50 overflow-y-auto overscroll-contain rounded-lg border border-zinc-200 bg-white p-1 shadow-lg"
              >
                {items.map((item, indice) => {
                  const contenido = (
                    <>
                      {item.icono ? (
                        <span className="shrink-0">{item.icono}</span>
                      ) : null}
                      {item.etiqueta}
                    </>
                  );
                  const clases = cn(
                    "flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm transition-colors",
                    item.peligro
                      ? "text-red-600 hover:bg-red-50"
                      : "text-zinc-700 hover:bg-zinc-100",
                  );

                  if (item.href) {
                    return (
                      <Link
                        key={indice}
                        href={item.href}
                        role="menuitem"
                        className={clases}
                        onClick={() => setAbierto(false)}
                      >
                        {contenido}
                      </Link>
                    );
                  }

                  return (
                    <button
                      key={indice}
                      type="button"
                      role="menuitem"
                      className={clases}
                      onClick={() => {
                        setAbierto(false);
                        if (item.confirmacion) setPendiente(item);
                        else ejecutar(item);
                      }}
                    >
                      {contenido}
                    </button>
                  );
                })}
              </div>
            </>,
            document.body,
          )
        : null}

      <DialogoConfirmacion
        abierto={pendiente !== null}
        alCerrar={() => setPendiente(null)}
        alConfirmar={() => pendiente && ejecutar(pendiente)}
        titulo={pendiente?.confirmacion?.titulo ?? ""}
        descripcion={pendiente?.confirmacion?.descripcion ?? ""}
        textoConfirmar={pendiente?.confirmacion?.textoConfirmar}
        cargando={enviando}
        peligro={pendiente?.peligro ?? true}
      />
    </div>
  );
}
