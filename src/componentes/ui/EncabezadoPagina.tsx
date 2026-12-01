import type { ReactNode } from "react";

export function EncabezadoPagina({
  titulo,
  descripcion,
  acciones,
}: {
  titulo: string;
  descripcion?: string;
  acciones?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
      <div className="min-w-0 space-y-1 sm:flex-1 sm:basis-56">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900">
          {titulo}
        </h1>
        {descripcion ? (
          <p className="max-w-2xl text-sm text-zinc-600">{descripcion}</p>
        ) : null}
      </div>
      {acciones ? (
        <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
          {acciones}
        </div>
      ) : null}
    </header>
  );
}
