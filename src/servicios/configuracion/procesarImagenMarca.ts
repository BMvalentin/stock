import { createHash } from "node:crypto";
import sharp from "sharp";
import { ErrorNegocio } from "@/lib/errores/ErrorNegocio";

export type ImagenMarcaProcesada = {
  contenido: Buffer<ArrayBuffer>;
  version: string;
};

export async function procesarImagenMarca(
  archivo: File,
  tipo: "logo" | "favicon",
): Promise<ImagenMarcaProcesada> {
  try {
    const entrada = sharp(await archivo.arrayBuffer(), { limitInputPixels: 16_777_216 });
    const { format } = await entrada.metadata();
    if (format !== "png" && format !== "jpeg" && format !== "webp") {
      throw new ErrorNegocio("Usá una imagen PNG, JPG o WebP.");
    }

    const imagen = entrada.rotate();
    const ajustada = tipo === "logo"
      ? imagen.resize(512, 512, { fit: "inside", withoutEnlargement: true })
      : imagen.resize(192, 192, { fit: "contain", background: "transparent" });
    const contenido = await ajustada.png().toBuffer();

    return { contenido, version: createHash("sha256").update(contenido).digest("hex") };
  } catch (error) {
    if (error instanceof ErrorNegocio) throw error;
    throw new ErrorNegocio("No pudimos leer la imagen. Probá con otro archivo.");
  }
}
