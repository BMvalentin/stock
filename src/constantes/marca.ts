export type MarcaComercio = {
  nombre: string;
  logoUrl: string | null;
  faviconUrl: string | null;
};

export const MARCA_PREDETERMINADA: MarcaComercio = {
  nombre: "Forrajeria Mendez",
  logoUrl: null,
  faviconUrl: null,
};

export const FAVICON_PREDETERMINADO = "/favicon.ico";
export const TAMANO_MAXIMO_ARCHIVO_MARCA = 1024 * 1024;
