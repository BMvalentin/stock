import type { ReactNode } from "react";
import { requerirEmpleado } from "@/lib/seguridad/requerirEmpleado";
import { EnvoltorioPanel } from "@/componentes/panel/EnvoltorioPanel";
import { AvisoInicialNotificaciones } from "@/componentes/notificaciones/AvisoInicialNotificaciones";
import { obtenerMarcaComercio } from "@/servicios/configuracion/obtenerMarcaComercio";

// Protección de todas las rutas del área del empleado: solo rol EMPLEADO. Un
// ADMIN es redirigido al panel administrativo (/admin).
export default async function LayoutEmpleado({
  children,
}: {
  children: ReactNode;
}) {
  const usuario = await requerirEmpleado();
  const marca = await obtenerMarcaComercio();

  return (
    <EnvoltorioPanel
      marca={marca}
      rol={usuario.rol}
      nombre={usuario.nombre}
      email={usuario.email}
    >
      <AvisoInicialNotificaciones autenticado />
      {children}
    </EnvoltorioPanel>
  );
}
