import Image from "next/image";
import { Sprout } from "lucide-react";
import { cn } from "@/lib/utilidades/cn";

export function SimboloComercio({ logoUrl, compacto = false }: {
  logoUrl?: string | null;
  compacto?: boolean;
}) {
  const tamano = compacto ? 24 : 48;

  return (
    <span aria-hidden="true" className={cn(
      "grid shrink-0 place-items-center overflow-hidden",
      compacto ? "size-6 rounded-md" : "size-12 rounded-xl",
      !logoUrl && "bg-[#e6eee4] text-[#284832]",
    )}>
      {logoUrl ? (
        <Image src={logoUrl} alt="" width={tamano} height={tamano} unoptimized className="size-full object-contain" />
      ) : (
        <Sprout className={compacto ? "size-4" : "size-6"} strokeWidth={1.75} />
      )}
    </span>
  );
}
