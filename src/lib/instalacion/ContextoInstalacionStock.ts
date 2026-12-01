import { createContext } from "react";

export type SolicitudInstalacion = Event & {
  prompt: () => Promise<unknown>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export const ContextoInstalacionStock = createContext<{
  disponible: boolean;
  instalada: boolean;
  instalando: boolean;
  modoAplicacion: boolean;
  instalar: () => Promise<boolean>;
} | null>(null);
