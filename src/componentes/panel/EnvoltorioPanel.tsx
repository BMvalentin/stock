"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { BarraLateral } from "@/componentes/panel/BarraLateral";
import { EncabezadoPanel } from "@/componentes/panel/EncabezadoPanel";
import { PiePanel } from "@/componentes/panel/PiePanel";
import { cn } from "@/lib/utilidades/cn";
import type { Rol } from "@/generated/prisma/enums";
import type { MarcaComercio } from "@/constantes/marca";

export function EnvoltorioPanel({
  children,
  marca,
  rol,
  nombre,
  email,
}: {
  children: ReactNode;
  marca: MarcaComercio;
  rol: Rol;
  nombre: string | null;
  email: string;
}) {
  const idBarraLateral = useId();
  const idMenuMovil = useId();
  const menuMovil = useRef<HTMLDialogElement>(null);
  const [barraCompacta, setBarraCompacta] = useState(false);
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);

  function abrirMenu() {
    const menu = menuMovil.current;
    if (!menu || menu.open) return;
    menu.showModal();
    setMenuMovilAbierto(true);
  }

  function cerrarMenu() {
    menuMovil.current?.close();
  }

  useEffect(() => {
    const pantallaEscritorio = window.matchMedia("(min-width: 64rem)");

    function alCambiarPantalla(evento: MediaQueryListEvent) {
      if (evento.matches) menuMovil.current?.close();
    }

    pantallaEscritorio.addEventListener("change", alCambiarPantalla);
    return () => pantallaEscritorio.removeEventListener("change", alCambiarPantalla);
  }, []);

  return (
    <div className="flex min-h-dvh min-w-0 flex-col bg-zinc-50 text-zinc-900">
      <div className={cn(
        "grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)]",
        barraCompacta ? "lg:grid-cols-[3.5rem_minmax(0,1fr)]" : "lg:grid-cols-[11.5rem_minmax(0,1fr)]",
      )}>
        <aside id={idBarraLateral} className="hidden min-w-0 lg:block">
          <div className="sticky top-0 flex max-h-[calc(100dvh_-_3.5rem)] flex-col">
            <BarraLateral rol={rol} marca={marca} compacta={barraCompacta} />
          </div>
        </aside>

        <div className="min-w-0">
          <EncabezadoPanel
            nombre={nombre}
            email={email}
            rol={rol}
            idBarraLateral={idBarraLateral}
            idMenuMovil={idMenuMovil}
            barraCompacta={barraCompacta}
            menuMovilAbierto={menuMovilAbierto}
            alAbrirMenu={abrirMenu}
            alAlternarBarra={() => setBarraCompacta((estado) => !estado)}
          />
          <main className="mx-auto w-full min-w-0 max-w-7xl px-4 py-5 sm:px-5">
            {children}
          </main>
        </div>
      </div>
      <PiePanel marca={marca} />

      <dialog
        id={idMenuMovil}
        ref={menuMovil}
        aria-label="Menú lateral"
        onClose={() => setMenuMovilAbierto(false)}
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) cerrarMenu();
        }}
        className="fixed inset-y-0 start-0 m-0 h-dvh max-h-none w-60 max-w-[calc(100%_-_3rem)] overflow-y-auto overscroll-contain bg-zinc-50 p-0 backdrop:bg-zinc-900/40 lg:hidden"
      >
        <BarraLateral rol={rol} marca={marca} alNavegar={cerrarMenu} alCerrar={cerrarMenu} />
      </dialog>
    </div>
  );
}
