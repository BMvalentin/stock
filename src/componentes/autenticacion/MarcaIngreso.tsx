import { SimboloComercio } from "@/componentes/ui/SimboloComercio";
import { obtenerMarcaComercio } from "@/servicios/configuracion/obtenerMarcaComercio";

export async function MarcaIngreso() {
  const { nombre, logoUrl } = await obtenerMarcaComercio();

  return (
    <>
      <SimboloComercio logoUrl={logoUrl} />
      <h1 className="mt-4 max-w-full text-2xl font-semibold tracking-tight text-pretty [overflow-wrap:anywhere]">
        {nombre}
      </h1>
    </>
  );
}
