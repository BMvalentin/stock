import { ModalInicioNotificaciones } from "@/componentes/notificaciones/ModalInicioNotificaciones";
import { obtenerConfiguracionPush } from "@/lib/notificaciones/obtenerConfiguracionPush";

export function AvisoInicialNotificaciones({ autenticado = false }: { autenticado?: boolean }) {
  const configuracion = obtenerConfiguracionPush();
  if (!configuracion) return null;

  return <ModalInicioNotificaciones clavePublica={configuracion.publicKey} autenticado={autenticado} />;
}
