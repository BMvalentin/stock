export type ResultadoNotificaciones =
  | { estado: "activo" | "inactivo" | "enviado" | "vencido" }
  | { estado: "error"; mensaje: string };
