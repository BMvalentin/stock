import { test } from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { esquemaConfiguracionGeneral } from "@/lib/validaciones/configuracion";
import { TAMANO_MAXIMO_ARCHIVO_MARCA } from "@/constantes/marca";
import { procesarImagenMarca } from "@/servicios/configuracion/procesarImagenMarca";

const configuracion = { nombreComercio: "Forrajería Méndez", moneda: "ARS", locale: "es-AR" };

test("guardar solo los datos generales conserva las imágenes", () => {
  const datos = esquemaConfiguracionGeneral.parse({
    ...configuracion,
    logo: new File([], ""),
    favicon: null,
    quitarLogo: null,
    quitarFavicon: null,
  });

  assert.equal(datos.logo, undefined);
  assert.equal(datos.favicon, undefined);
  assert.equal(datos.quitarLogo, false);
  assert.equal(datos.quitarFavicon, false);
});

test("la configuración rechaza archivos mayores a 1 MB y formatos no admitidos", () => {
  const resultado = esquemaConfiguracionGeneral.safeParse({
    ...configuracion,
    logo: new File([new Uint8Array(TAMANO_MAXIMO_ARCHIVO_MARCA + 1)], "logo.png", { type: "image/png" }),
    favicon: new File(["<svg/>"], "favicon.svg", { type: "image/svg+xml" }),
  });

  assert.equal(resultado.success, false);
  assert.deepEqual(resultado.error.issues.map(({ path }) => path[0]), ["logo", "favicon"]);
});

test("las imágenes se publican como PNG con tamaño acotado y versión por contenido", async () => {
  const contenido = await sharp({
    create: { width: 1200, height: 600, channels: 3, background: "#284832" },
  }).webp().toBuffer();
  const archivo = new File([contenido], "marca.webp", { type: "image/webp" });
  const [logo, favicon, logoRepetido] = await Promise.all([
    procesarImagenMarca(archivo, "logo"),
    procesarImagenMarca(archivo, "favicon"),
    procesarImagenMarca(archivo, "logo"),
  ]);

  const datosLogo = await sharp(logo.contenido).metadata();
  const datosFavicon = await sharp(favicon.contenido).metadata();
  assert.deepEqual([datosLogo.format, datosLogo.width, datosLogo.height], ["png", 512, 256]);
  assert.deepEqual([datosFavicon.format, datosFavicon.width, datosFavicon.height], ["png", 192, 192]);
  assert.equal(logo.version, logoRepetido.version);
  assert.notEqual(logo.version, favicon.version);
});

test("el procesamiento verifica el contenido aunque el navegador declare un tipo válido", async () => {
  const archivo = new File(["<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'/>"], "logo.png", { type: "image/png" });

  await assert.rejects(() => procesarImagenMarca(archivo, "logo"), /PNG, JPG o WebP/);
});
