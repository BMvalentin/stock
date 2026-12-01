import { Menu, PanelLeft } from "lucide-react";
import { MigasDePan } from "@/componentes/panel/MigasDePan";
import { MenuUsuario } from "@/componentes/panel/MenuUsuario";
import type { Rol } from "@/generated/prisma/enums";

export function EncabezadoPanel({
  nombre,
  email,
  rol,
  idBarraLateral,
  idMenuMovil,
  barraCompacta,
  menuMovilAbierto,
  alAbrirMenu,
  alAlternarBarra,
}: {
  nombre: string | null;
  email: string;
  rol: Rol;
  idBarraLateral: string;
  idMenuMovil: string;
  barraCompacta: boolean;
  menuMovilAbierto: boolean;
  alAbrirMenu: () => void;
  alAlternarBarra: () => void;
}) {
  const etiquetaBarra = barraCompacta ? "Expandir menú lateral" : "Contraer menú lateral";

  return (
    <header className="sticky top-0 z-20 flex h-14 min-w-0 items-center gap-2 bg-zinc-50 px-4 sm:px-5">
      <button
        type="button"
        onClick={alAbrirMenu}
        aria-label="Abrir menú lateral"
        aria-controls={idMenuMovil}
        aria-expanded={menuMovilAbierto}
        aria-haspopup="dialog"
        className="grid size-11 shrink-0 place-items-center rounded-md text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900 lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        onClick={alAlternarBarra}
        aria-label={etiquetaBarra}
        title={etiquetaBarra}
        aria-controls={idBarraLateral}
        aria-expanded={!barraCompacta}
        className="hidden size-9 shrink-0 place-items-center rounded-md text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900 lg:grid"
      >
        <PanelLeft className="size-5" aria-hidden="true" strokeWidth={1.75} />
      </button>

      <MigasDePan />

      <div className="ml-auto shrink-0">
        <MenuUsuario nombre={nombre} email={email} rol={rol} />
      </div>
    </header>
  );
}
