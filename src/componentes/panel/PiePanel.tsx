import { MarcaPanel } from "@/componentes/panel/MarcaPanel";
import type { MarcaComercio } from "@/constantes/marca";

export function PiePanel({ marca }: { marca: MarcaComercio }) {
  return (
    <footer className="flex min-h-14 w-full shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] sm:px-5">
      <MarcaPanel marca={marca} />
      <a
        href="https://logabyte.com.ar/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center rounded-md text-sm text-zinc-600 underline decoration-zinc-400 underline-offset-4 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-600"
      >
        Logabyte
      </a>
    </footer>
  );
}
