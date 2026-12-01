import { z } from "zod";
import { TIPOS_MIME_IMAGEN_PERMITIDOS } from "@/constantes/imagenes";
import { TAMANO_MAXIMO_ARCHIVO_MARCA } from "@/constantes/marca";

const esquemaArchivoMarca = z.preprocess(
  (valor) => valor === null || (valor instanceof File && valor.size === 0 && !valor.name)
    ? undefined
    : valor,
  z.file()
    .min(1, "El archivo está vacío.")
    .max(TAMANO_MAXIMO_ARCHIVO_MARCA, "La imagen no puede superar 1 MB.")
    .mime([...TIPOS_MIME_IMAGEN_PERMITIDOS], "Usá una imagen PNG, JPG o WebP.")
    .optional(),
);

const esquemaQuitarImagen = z.literal("on").nullish().transform(Boolean);

export const esquemaConfiguracionGeneral = z.object({
  nombreComercio: z
    .string()
    .trim()
    .min(1, "El nombre del comercio es obligatorio")
    .max(120, "Máximo 120 caracteres"),
  moneda: z
    .string()
    .trim()
    .length(3, "Usá el código de 3 letras (por ejemplo ARS)")
    .toUpperCase(),
  locale: z
    .string()
    .trim()
    .min(2, "Locale inválido")
    .max(10, "Locale inválido"),
  logo: esquemaArchivoMarca,
  favicon: esquemaArchivoMarca,
  quitarLogo: esquemaQuitarImagen,
  quitarFavicon: esquemaQuitarImagen,
});

export const esquemaMetodoPago = z.object({
  codigo: z
    .string()
    .trim()
    .min(2, "El código es obligatorio")
    .max(30, "Máximo 30 caracteres")
    .transform((valor) => valor.toUpperCase().replace(/\s+/g, "_")),
  nombre: z
    .string()
    .trim()
    .min(1, "El nombre es obligatorio")
    .max(60, "Máximo 60 caracteres"),
  orden: z.coerce
    .number()
    .int("Debe ser un número entero")
    .min(0, "No puede ser negativo"),
});

export const esquemaConfiguracionEnvio = z.object({
  tipo: z.enum(
    ["SIN_CARGO", "TARIFA_FIJA", "POR_PRODUCTO", "POR_BULTO"],
    { message: "Tipo de cálculo inválido" },
  ),
  precio: z.coerce.number().min(0, "El precio no puede ser negativo"),
});
