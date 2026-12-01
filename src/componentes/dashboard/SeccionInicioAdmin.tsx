import type { ReactNode } from "react";
import Link from "next/link";

export function SeccionInicioAdmin({
  titulo,
  descripcion,
  enlace,
  textoEnlace,
  children,
}: {
  titulo: string;
  descripcion?: string;
  enlace: string;
  textoEnlace: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-xl border border-zinc-200/80 bg-white p-4 sm:p-5">
      <header className="mb-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div className="min-w-0">
          <h2 className="text-base font-semibold tracking-tight text-zinc-900">{titulo}</h2>
          {descripcion ? <p className="mt-1 text-sm text-zinc-600">{descripcion}</p> : null}
        </div>
        <Link
          href={enlace}
          className="inline-flex min-h-7 items-center rounded-sm text-sm font-medium text-[#284832] underline decoration-[#667f6b] underline-offset-[3px] hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#284832]"
        >
          {textoEnlace}
        </Link>
      </header>
      {children}
    </section>
  );
}
