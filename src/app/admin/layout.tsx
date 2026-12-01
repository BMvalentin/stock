import type { ReactNode } from "react";
import { requerirAdmin } from "@/lib/seguridad/requerirAdmin";
import { EnvoltorioPanel } from "@/componentes/panel/EnvoltorioPanel";
import { AvisoInicialNotificaciones } from "@/componentes/notificaciones/AvisoInicialNotificaciones";

// Protección de todas las rutas del panel administrativo: solo ADMIN. Un
// EMPLEADO es redirigido a su área (/empleado).
export default async function LayoutPanel({
  children,
}: {
  children: ReactNode;
}) {
  const usuario = await requerirAdmin();

  return (
    <EnvoltorioPanel
      rol={usuario.rol}
      nombre={usuario.nombre}
      email={usuario.email}
    >
      <AvisoInicialNotificaciones autenticado />
      {children}
    </EnvoltorioPanel>
  );
}
