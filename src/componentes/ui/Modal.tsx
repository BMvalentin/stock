"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utilidades/cn";

const ANCHOS = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
} as const;

export function Modal({
  abierto,
  alCerrar,
  titulo,
  descripcion,
  ancho = "md",
  children,
}: {
  abierto: boolean;
  alCerrar: () => void;
  titulo: string;
  descripcion?: string;
  ancho?: keyof typeof ANCHOS;
  children: ReactNode;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const elemento = dialogo.current;
    if (!abierto || !elemento) return;

    const focoAnterior = document.activeElement;
    elemento.showModal();

    return () => {
      elemento.close();
      if (focoAnterior instanceof HTMLElement && focoAnterior.isConnected) {
        focoAnterior.focus({ preventScroll: true });
      }
    };
  }, [abierto]);

  if (!abierto) return null;

  return (
    <dialog
      ref={dialogo}
      aria-labelledby={`${id}-titulo`}
      aria-describedby={descripcion ? `${id}-descripcion` : undefined}
      className={cn(
        "fixed inset-0 mx-auto mb-auto mt-12 max-h-[calc(100dvh_-_4rem)] w-[calc(100%_-_2rem)] overflow-y-auto overscroll-contain rounded-xl border border-zinc-200 bg-white p-0 shadow-xl backdrop:bg-zinc-900/40 sm:my-auto sm:max-h-[calc(100dvh_-_2rem)]",
        ANCHOS[ancho],
      )}
      onCancel={(evento) => {
        evento.preventDefault();
        alCerrar();
      }}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) alCerrar();
      }}
    >
      <div>
        <div className="flex items-start justify-between gap-4 border-b border-zinc-100 px-5 py-4">
          <div className="min-w-0 space-y-0.5">
            <h2 id={`${id}-titulo`} className="text-base font-semibold text-zinc-900">{titulo}</h2>
            {descripcion ? (
              <p id={`${id}-descripcion`} className="text-sm text-zinc-500">{descripcion}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={alCerrar}
            aria-label="Cerrar"
            className="-my-2 -mr-2 grid size-9 shrink-0 place-items-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="min-w-0 px-4 py-4 sm:px-5">{children}</div>
      </div>
    </dialog>
  );
}
