export function MarcaPanel({ compacta = false }: { compacta?: boolean }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2 text-sm font-semibold tracking-tight text-zinc-900">
      <span
        aria-hidden="true"
        className="grid size-6 shrink-0 place-items-center rounded-md bg-zinc-900 text-xs font-bold text-white"
      >
        S
      </span>
      <span className={compacta ? "sr-only" : undefined}>Gestión de Stock</span>
    </span>
  );
}
