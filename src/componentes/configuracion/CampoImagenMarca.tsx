import Image from "next/image";
import { Campo } from "@/componentes/ui/Campo";
import { CampoCheckbox } from "@/componentes/ui/CampoCheckbox";
import { SimboloComercio } from "@/componentes/ui/SimboloComercio";
import { TIPOS_MIME_IMAGEN_PERMITIDOS } from "@/constantes/imagenes";
import { FAVICON_PREDETERMINADO } from "@/constantes/marca";

export function CampoImagenMarca({ tipo, url, error }: {
  tipo: "logo" | "favicon";
  url: string | null;
  error?: string;
}) {
  const esLogo = tipo === "logo";
  const etiqueta = esLogo ? "Logo" : "Favicon de la pestaña";

  return (
    <div className="min-w-0 space-y-3 rounded-lg border border-zinc-200 px-3 py-4 sm:px-4">
      <div className="flex min-w-0 items-start gap-3">
        {esLogo ? (
          <SimboloComercio logoUrl={url} />
        ) : (
          <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-zinc-100">
            <Image src={url ?? FAVICON_PREDETERMINADO} alt="" width={24} height={24} unoptimized className="size-6 object-contain" />
          </span>
        )}
        <Campo etiqueta={etiqueta} htmlFor={tipo}>
          <p className="text-xs text-zinc-600">{url ? "Imagen actual" : "Imagen predeterminada"}</p>
        </Campo>
      </div>

      <input
        type="file"
        id={tipo}
        name={tipo}
        accept={TIPOS_MIME_IMAGEN_PERMITIDOS.join(",")}
        aria-invalid={Boolean(error)}
        aria-describedby={`${tipo}-estado`}
        className="block w-full min-w-0 max-w-full rounded-md border border-zinc-300 text-sm text-zinc-700 file:me-2 file:cursor-pointer file:border-0 file:bg-zinc-100 file:px-2.5 file:py-2 file:text-sm file:font-medium file:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-700"
      />
      <p id={`${tipo}-estado`} className={error ? "text-xs text-red-700" : "text-xs text-zinc-600"}>
        {error ?? "PNG, JPG o WebP de hasta 1 MB."}
      </p>

      {url ? (
        <CampoCheckbox
          name={esLogo ? "quitarLogo" : "quitarFavicon"}
          etiqueta="Volver a la imagen predeterminada"
        />
      ) : null}
    </div>
  );
}
