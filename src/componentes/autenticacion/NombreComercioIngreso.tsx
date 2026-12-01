import { obtenerNombreComercio } from "@/servicios/configuracion/obtenerNombreComercio";

export async function NombreComercioIngreso({ alternativo }: { alternativo: string }) {
  return (await obtenerNombreComercio()) ?? alternativo;
}
