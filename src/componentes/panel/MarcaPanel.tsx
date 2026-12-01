import { SimboloComercio } from "@/componentes/ui/SimboloComercio";
import type { MarcaComercio } from "@/constantes/marca";

export function MarcaPanel({ marca, compacta = false }: { marca: MarcaComercio; compacta?: boolean }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2 text-sm font-semibold tracking-tight text-zinc-900">
      <SimboloComercio compacto logoUrl={marca.logoUrl} />
      <span className={compacta ? "sr-only" : "min-w-0 leading-snug [overflow-wrap:anywhere]"}>
        {marca.nombre}
      </span>
    </span>
  );
}
